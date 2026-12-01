<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MediaAsset;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Validator;

class MediaController extends Controller
{
    public function index(Request $request)
    {
        $query = MediaAsset::latest();
        if ($request->filled('type') && in_array($request->input('type'), ['image', 'video'], true)) {
            $query->where('type', $request->input('type'));
        }

        return response()->json([
            'success' => true,
            'data' => $query->get(),
        ]);
    }

    public function store(Request $request)
    {
        // Case 1: File upload (image or video)
        if ($request->hasFile('file')) {
            $validator = Validator::make($request->all(), [
                'file' => 'required|file|mimes:jpg,jpeg,png,webp,gif,svg,mp4,webm,mov,ogg|max:102400',
                'title' => 'nullable|string|max:200',
                'alt_text' => 'nullable|string|max:255',
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'success' => false,
                    'message' => $validator->errors()->first(),
                ], 422);
            }

            $file = $request->file('file');
            $mime = $file->getMimeType() ?: '';
            $ext = strtolower($file->getClientOriginalExtension());
            $isVideo = str_starts_with($mime, 'video/') || in_array($ext, ['mp4', 'webm', 'mov', 'ogg'], true);
            $type = $isVideo ? 'video' : 'image';

            $uploadDir = public_path('uploads/media');
            if (!File::isDirectory($uploadDir)) {
                File::makeDirectory($uploadDir, 0755, true, true);
            }

            $fileSize = $file->getSize();
            $originalName = pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME);
            $filename = $type . '_' . uniqid() . '_' . time() . '.' . $ext;
            $file->move($uploadDir, $filename);

            $relativePath = 'uploads/media/' . $filename;
            $fullUrl = url($relativePath);

            $asset = MediaAsset::create([
                'title' => $request->input('title') ?: $originalName,
                'type' => $type,
                'source_type' => 'upload',
                'file_path' => $relativePath,
                'url' => $fullUrl,
                'mime_type' => $mime,
                'file_size' => $fileSize,
                'alt_text' => $request->input('alt_text') ?: $originalName,
            ]);

            return response()->json([
                'success' => true,
                'message' => 'Media uploaded successfully.',
                'data' => $asset,
            ], 201);
        }

        // Case 2: External URL (image URL, YouTube/Vimeo/MP4 link)
        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:200',
            'type' => 'required|in:image,video',
            'url' => 'required|string|max:1000',
            'alt_text' => 'nullable|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => $validator->errors()->first(),
            ], 422);
        }

        $asset = MediaAsset::create([
            'title' => trim($request->input('title')),
            'type' => $request->input('type'),
            'source_type' => 'url',
            'file_path' => null,
            'url' => trim($request->input('url')),
            'alt_text' => $request->input('alt_text') ?: trim($request->input('title')),
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Media link saved successfully.',
            'data' => $asset,
        ], 201);
    }

    public function destroy(int $id)
    {
        $asset = MediaAsset::find($id);
        if (!$asset) {
            return response()->json(['success' => false, 'message' => 'Media asset not found.'], 404);
        }

        if ($asset->source_type === 'upload' && !empty($asset->file_path)) {
            $fullPath = public_path($asset->file_path);
            if (File::exists($fullPath)) {
                File::delete($fullPath);
            }
        }

        $asset->delete();

        return response()->json([
            'success' => true,
            'message' => 'Media asset deleted.',
        ]);
    }
}
