@extends('layout')

@section('title','File Complaint')

@section('content')
<div class="glass">
  <h1 class="text-2xl font-bold mb-4">File a Complaint</h1>
  <form method="POST" action="{{ route('complaints.store') }}" enctype="multipart/form-data">
    @csrf
    <div class="grid grid-cols-1 gap-4">
      <input name="name" placeholder="Your full name" class="p-2 border rounded" required>
      <input name="email" type="email" placeholder="Email" class="p-2 border rounded" required>
      <input name="phone" placeholder="Phone (optional)" class="p-2 border rounded">
      <select name="category" class="p-2 border rounded">
        <option value="billing">Billing</option>
        <option value="service">Service Quality</option>
        <option value="fraud">Fraud/Abuse</option>
        <option value="other">Other</option>
      </select>
      <textarea name="description" rows="5" placeholder="Describe your complaint" class="p-2 border rounded" required></textarea>
      <input type="file" name="attachment" class="p-2">
      <div class="flex justify-end">
        <button class="bg-teal-600 text-white px-4 py-2 rounded">Submit Complaint</button>
      </div>
    </div>
  </form>
</div>
@endsection
