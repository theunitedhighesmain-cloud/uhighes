<?php
// Lightweight PHP JSON API for local testing
// Usage: php -S localhost:8000 -t backend_php

declare(strict_types=1);

// Basic helpers
function jsonResponse($data, $status = 200) {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

function getBody() {
    $raw = file_get_contents('php://input');
    $data = json_decode($raw, true);
    return is_array($data) ? $data : [];
}

function generateTicket() {
    $now = new DateTime('now', new DateTimeZone('UTC'));
    return sprintf('TUH-%s-%04d', $now->format('Ymd'), random_int(1000, 9999));
}

// Setup SQLite DB
$dbFile = __DIR__ . '/data.sqlite';
$init = !file_exists($dbFile);
$pdo = new PDO('sqlite:' . $dbFile);
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

if ($init) {
    $pdo->exec("CREATE TABLE complaints (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ticket TEXT UNIQUE,
        name TEXT,
        email TEXT,
        phone TEXT,
        category TEXT,
        description TEXT,
        attachment TEXT,
        status TEXT DEFAULT 'open',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );");

    $pdo->exec("CREATE TABLE contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        subject TEXT,
        message TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );");
}

// Simple router
$method = $_SERVER['REQUEST_METHOD'];
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$segments = array_values(array_filter(explode('/', $uri)));

// CORS for local dev
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS, PATCH');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

try {
    if ($segments[0] === 'api' && ($segments[1] ?? '') === 'complaints') {
        // /api/complaints or /api/complaints/{ticket}
        if ($method === 'POST' && count($segments) === 2) {
            $body = getBody();
            // Basic validation
            foreach (['name','email','category','description'] as $f) {
                if (empty($body[$f])) {
                    jsonResponse(['status'=>'error','message'=>"Missing field: $f"], 400);
                }
            }

            // simple email check
            if (!filter_var($body['email'], FILTER_VALIDATE_EMAIL)) {
                jsonResponse(['status'=>'error','message'=>'Invalid email'], 400);
            }

            $ticket = generateTicket();
            $stmt = $pdo->prepare('INSERT INTO complaints (ticket,name,email,phone,category,description,attachment,status) VALUES (:ticket,:name,:email,:phone,:category,:description,:attachment,:status)');
            $stmt->execute([
                ':ticket'=>$ticket,
                ':name'=>$body['name'],
                ':email'=>$body['email'],
                ':phone'=>$body['phone'] ?? null,
                ':category'=>$body['category'],
                ':description'=>$body['description'],
                ':attachment'=>$body['attachment'] ?? null,
                ':status'=>'open'
            ]);

            jsonResponse(['status'=>'success','message'=>'Complaint filed','data'=>['ticket'=>$ticket]], 201);
        }

        if ($method === 'GET' && isset($segments[2])) {
            $ticket = $segments[2];
            $stmt = $pdo->prepare('SELECT * FROM complaints WHERE ticket = :ticket LIMIT 1');
            $stmt->execute([':ticket'=>$ticket]);
            $row = $stmt->fetch(PDO::FETCH_ASSOC);
            if (!$row) jsonResponse(['status'=>'error','message'=>'Not found'], 404);
            jsonResponse(['status'=>'success','data'=>$row]);
        }

        if ($method === 'GET') {
            // list (limited)
            $stmt = $pdo->query('SELECT * FROM complaints ORDER BY created_at DESC LIMIT 50');
            $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);
            jsonResponse(['status'=>'success','count'=>count($rows),'data'=>$rows]);
        }

        // PATCH update status
        if ($method === 'PATCH' && isset($segments[2])) {
            $ticket = $segments[2];
            $body = getBody();
            if (empty($body['status'])) jsonResponse(['status'=>'error','message'=>'Missing status'],400);
            $stmt = $pdo->prepare('UPDATE complaints SET status = :status WHERE ticket = :ticket');
            $stmt->execute([':status'=>$body['status'], ':ticket'=>$ticket]);
            jsonResponse(['status'=>'success','message'=>'Updated']);
        }
    }

    if ($segments[0] === 'api' && ($segments[1] ?? '') === 'contact') {
        if ($method === 'POST') {
            $body = getBody();
            foreach (['name','email','subject','message'] as $f) {
                if (empty($body[$f])) jsonResponse(['status'=>'error','message'=>"Missing $f"],400);
            }
            $stmt = $pdo->prepare('INSERT INTO contacts (name,email,subject,message) VALUES (:name,:email,:subject,:message)');
            $stmt->execute([
                ':name'=>$body['name'],
                ':email'=>$body['email'],
                ':subject'=>$body['subject'],
                ':message'=>$body['message']
            ]);
            jsonResponse(['status'=>'success','message'=>'Message received']);
        }
    }

    // Default: show simple HTML page for API root
    if ($uri === '/' || $uri === '/index.php') {
        header('Content-Type: text/html; charset=utf-8');
        echo "<h2>THE UNITED HIGHES — PHP API</h2><p>Use endpoints under <code>/api</code></p>";
        exit;
    }

    // If nothing matched
    http_response_code(404);
    echo 'Not found';
} catch (Exception $e) {
    jsonResponse(['status'=>'error','message'=>$e->getMessage()], 500);
}

