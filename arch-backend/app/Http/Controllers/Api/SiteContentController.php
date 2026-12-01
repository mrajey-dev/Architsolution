<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\BusinessLead;
use App\Models\CmsEcommerceSystem;
use App\Models\CmsMediaPost;
use App\Models\CmsProcessStep;
use App\Models\CmsProject;
use App\Models\CmsService;
use App\Models\CmsStat;
use App\Models\CmsTechnology;
use App\Models\CmsWhyUs;
use App\Models\ContactInquiry;
use App\Models\MediaAsset;
use App\Models\SiteSection;
use App\Models\Testimonial;
use Illuminate\Http\Request;

class SiteContentController extends Controller
{
    /**
     * Public aggregated endpoint returning all dynamic website sections and collections.
     */
    public function index()
    {
        $sections = SiteSection::all()->mapWithKeys(function ($section) {
            return [$section->section_key => $section->content];
        });

        return response()->json([
            'success' => true,
            'data' => [
                'sections' => $sections,
                'services' => CmsService::where('is_active', true)->orderBy('sort_order')->orderBy('id')->get(),
                'technologies' => CmsTechnology::where('is_active', true)->orderBy('sort_order')->orderBy('id')->get(),
                'whyUs' => CmsWhyUs::where('is_active', true)->orderBy('sort_order')->orderBy('id')->get(),
                'processSteps' => CmsProcessStep::where('is_active', true)->orderBy('sort_order')->orderBy('id')->get(),
                'projects' => CmsProject::where('is_active', true)->orderBy('sort_order')->orderBy('id')->get(),
                'stats' => CmsStat::where('is_active', true)->orderBy('sort_order')->orderBy('id')->get(),
                'ecommerceSystems' => CmsEcommerceSystem::where('is_active', true)->orderBy('sort_order')->orderBy('id')->get(),
                'mediaPosts' => CmsMediaPost::where('is_active', true)->orderBy('sort_order')->orderBy('id')->get(),
            ],
        ]);
    }

    /**
     * Admin dashboard overview stats and recent activity.
     */
    public function dashboard()
    {
        return response()->json([
            'success' => true,
            'data' => [
                'counts' => [
                    'contact_inquiries' => ContactInquiry::count(),
                    'new_contact_inquiries' => ContactInquiry::where('status', 'new')->count(),
                    'business_leads' => BusinessLead::count(),
                    'new_business_leads' => BusinessLead::where('status', 'new')->count(),
                    'testimonials' => Testimonial::count(),
                    'services' => CmsService::count(),
                    'projects' => CmsProject::count(),
                    'ecommerce_systems' => CmsEcommerceSystem::count(),
                    'media_posts' => CmsMediaPost::count(),
                    'media_assets' => MediaAsset::count(),
                ],
                'recent_inquiries' => ContactInquiry::latest()->take(5)->get(),
                'recent_leads' => BusinessLead::latest()->take(5)->get(),
            ],
        ]);
    }

    /**
     * List all editable site sections.
     */
    public function listSections()
    {
        return response()->json([
            'success' => true,
            'data' => SiteSection::orderBy('id')->get(),
        ]);
    }

    /**
     * Update a specific site section's JSON content.
     */
    public function updateSection(Request $request, string $sectionKey)
    {
        $content = $request->input('content');
        if (!is_array($content)) {
            return response()->json([
                'success' => false,
                'message' => 'Content payload must be an object/array.',
            ], 422);
        }

        $section = SiteSection::firstOrNew(['section_key' => $sectionKey]);
        if (!$section->exists) {
            $section->title = $request->input('title', ucfirst(str_replace('_', ' ', $sectionKey)));
        } elseif ($request->filled('title')) {
            $section->title = $request->input('title');
        }

        $existing = is_array($section->content) ? $section->content : [];
        $section->content = array_merge($existing, $content);
        $section->save();

        return response()->json([
            'success' => true,
            'message' => 'Section updated successfully.',
            'data' => $section,
        ]);
    }
}
