<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ContactInquiry;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ContactInquiryController extends Controller
{
    /**
     * Public endpoint for Contact Form & Ecommerce System Inquiry modal submissions.
     */
    public function store(Request $request)
    {
        $projectDetails = $request->input('projectDetails', $request->input('project_details'));

        $validator = Validator::make([
            'name' => $request->input('name'),
            'email' => $request->input('email'),
            'phone' => $request->input('phone'),
            'company' => $request->input('company'),
            'service' => $request->input('service'),
            'project_details' => $projectDetails,
        ], [
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:60',
            'company' => 'nullable|string|max:255',
            'service' => 'nullable|string|max:255',
            'project_details' => 'required|string|max:5000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => $validator->errors()->first(),
                'errors' => $validator->errors(),
            ], 422);
        }

        $referenceId = 'ARCH-INQ-' . rand(100000, 999999);

        $inquiry = ContactInquiry::create([
            'reference_id' => $referenceId,
            'name' => strip_tags(trim($request->input('name'))),
            'email' => strtolower(trim($request->input('email'))),
            'phone' => $request->input('phone') ? strip_tags(trim($request->input('phone'))) : null,
            'company' => $request->input('company') ? strip_tags(trim($request->input('company'))) : null,
            'service' => $request->input('service') ? strip_tags(trim($request->input('service'))) : 'General Inquiry',
            'project_details' => strip_tags(trim($projectDetails)),
            'source' => $request->input('source', 'contact_form'),
            'status' => 'new',
            'ip_address' => $request->ip(),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Thank you! Your project request has been submitted. Our engineering team will get back to you within 24 hours.',
            'referenceId' => $inquiry->reference_id,
            'reference_id' => $inquiry->reference_id,
            'data' => $inquiry,
        ], 201);
    }

    /**
     * Admin listing of contact form inquiries.
     */
    public function index(Request $request)
    {
        $query = ContactInquiry::latest();

        if ($request->filled('status') && $request->input('status') !== 'all') {
            $query->where('status', $request->input('status'));
        }

        if ($request->filled('search')) {
            $search = trim($request->input('search'));
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('company', 'like', "%{$search}%")
                  ->orWhere('reference_id', 'like', "%{$search}%")
                  ->orWhere('service', 'like', "%{$search}%");
            });
        }

        return response()->json([
            'success' => true,
            'data' => $query->get(),
        ]);
    }

    /**
     * Admin update status / notes.
     */
    public function update(Request $request, int $id)
    {
        $inquiry = ContactInquiry::findOrFail($id);

        $validator = Validator::make($request->all(), [
            'status' => 'nullable|in:new,contacted,in_discussion,resolved,archived',
            'admin_notes' => 'nullable|string|max:3000',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => $validator->errors()->first(),
            ], 422);
        }

        if ($request->has('status')) {
            $inquiry->status = $request->input('status');
        }
        if ($request->has('admin_notes')) {
            $inquiry->admin_notes = $request->input('admin_notes');
        }
        $inquiry->save();

        return response()->json([
            'success' => true,
            'message' => 'Inquiry updated.',
            'data' => $inquiry,
        ]);
    }

    public function destroy(int $id)
    {
        $inquiry = ContactInquiry::findOrFail($id);
        $inquiry->delete();

        return response()->json([
            'success' => true,
            'message' => 'Inquiry deleted.',
        ]);
    }
}
