<?php
namespace App\Http\Controllers;

use App\Models\Complaint;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ComplaintController extends Controller
{
    // Create a new complaint
    public function store(Request $request)
    {
        // validate
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:50',
            'category' => 'required|string|max:100',
            'description' => 'required|string',
            'attachment' => 'nullable|file|mimes:jpg,jpeg,png,pdf,doc,docx|max:5120',
        ]);

        // generate ticket
        $data['ticket'] = $this->generateTicket();

        // store attachment securely
        if ($request->hasFile('attachment')) {
            $path = $request->file('attachment')->store('attachments', 'public');
            $data['attachment'] = $path;
        }

        $complaint = Complaint::create($data);

        return redirect()->route('complaints.show', $complaint->id)->with('status', 'Complaint filed successfully. Tracking: ' . $complaint->ticket);

        return response()->json($complaint, 201);
    }

    // Show complaint by ticket
    public function show($ticket)
    {
        $complaint = Complaint::where('ticket', $ticket)->first();
        if(!$complaint) return response()->json(['error'=>'Not found'], 404);
        return response()->json($complaint);
    }

    // List recent complaints
    public function index()
    {
        $list = Complaint::orderBy('created_at', 'desc')->paginate(25);
        return response()->json($list);
    }

    // Update status (admin/agent use)
    public function updateStatus(Request $request, $ticket)
    {
        $data = $request->validate(['status'=>'required|string|max:50']);
        $complaint = Complaint::where('ticket', $ticket)->first();
        if(!$complaint) return response()->json(['error'=>'Not found'], 404);
        $complaint->status = $data['status'];
        $complaint->save();
        return response()->json($complaint);
    }

    private function generateTicket()
    {
        $now = now();
        $rand = mt_rand(1000, 9999);
        return sprintf('TUH-%s-%04d', $now->format('Ymd'), $rand);
    }
}
