<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CmsEcommerceSystem;
use App\Models\CmsMediaPost;
use App\Models\CmsProcessStep;
use App\Models\CmsProject;
use App\Models\CmsService;
use App\Models\CmsStat;
use App\Models\CmsTechnology;
use App\Models\CmsWhyUs;
use App\Models\Testimonial;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

class AdminResourceController extends Controller
{
    /**
     * Uniform resource map to keep CRUD consistent without duplicated controllers.
     */
    protected function getConfig(string $resource): ?array
    {
        $map = [
            'services' => [
                'model' => CmsService::class,
                'order' => ['sort_order', 'id'],
                'rules' => [
                    'step' => 'nullable|string|max:40',
                    'number' => 'nullable|string|max:20',
                    'title' => 'required|string|max:180',
                    'subtitle' => 'nullable|string|max:220',
                    'description' => 'required|string',
                    'icon_name' => 'nullable|string|max:60',
                    'color' => 'nullable|string|max:30',
                    'glow_color' => 'nullable|string|max:60',
                    'features' => 'nullable|array',
                    'tech_stack' => 'nullable|array',
                    'image_url' => 'nullable|string|max:500',
                    'video_url' => 'nullable|string|max:500',
                    'sort_order' => 'nullable|integer',
                    'is_active' => 'nullable|boolean',
                ],
            ],
            'technologies' => [
                'model' => CmsTechnology::class,
                'order' => ['sort_order', 'id'],
                'rules' => [
                    'step' => 'nullable|string|max:20',
                    'name' => 'required|string|max:180',
                    'subtitle' => 'nullable|string|max:220',
                    'description' => 'required|string',
                    'icon_name' => 'nullable|string|max:60',
                    'techs' => 'nullable|array',
                    'sort_order' => 'nullable|integer',
                    'is_active' => 'nullable|boolean',
                ],
            ],
            'why-us' => [
                'model' => CmsWhyUs::class,
                'order' => ['sort_order', 'id'],
                'rules' => [
                    'title' => 'required|string|max:180',
                    'description' => 'required|string',
                    'icon_name' => 'nullable|string|max:60',
                    'sort_order' => 'nullable|integer',
                    'is_active' => 'nullable|boolean',
                ],
            ],
            'process-steps' => [
                'model' => CmsProcessStep::class,
                'order' => ['sort_order', 'id'],
                'rules' => [
                    'number' => 'nullable|string|max:20',
                    'title' => 'required|string|max:150',
                    'description' => 'required|string',
                    'icon_name' => 'nullable|string|max:60',
                    'sort_order' => 'nullable|integer',
                    'is_active' => 'nullable|boolean',
                ],
            ],
            'projects' => [
                'model' => CmsProject::class,
                'order' => ['sort_order', 'id'],
                'rules' => [
                    'group_type' => 'required|in:active,prospect',
                    'name' => 'required|string|max:150',
                    'role' => 'nullable|string|max:180',
                    'url' => 'nullable|string|max:255',
                    'avatar' => 'nullable|string|max:500',
                    'image_url' => 'nullable|string|max:500',
                    'video_url' => 'nullable|string|max:500',
                    'tag' => 'nullable|string|max:80',
                    'status_label' => 'nullable|string|max:100',
                    'project_title' => 'required|string|max:200',
                    'metrics' => 'nullable|string|max:120',
                    'impact' => 'nullable|string',
                    'tech' => 'nullable|array',
                    'sort_order' => 'nullable|integer',
                    'is_active' => 'nullable|boolean',
                ],
            ],
            'stats' => [
                'model' => CmsStat::class,
                'order' => ['sort_order', 'id'],
                'rules' => [
                    'value' => 'required|numeric',
                    'suffix' => 'nullable|string|max:20',
                    'label' => 'required|string|max:150',
                    'description' => 'nullable|string|max:300',
                    'sort_order' => 'nullable|integer',
                    'is_active' => 'nullable|boolean',
                ],
            ],
            'ecommerce-systems' => [
                'model' => CmsEcommerceSystem::class,
                'order' => ['sort_order', 'id'],
                'rules' => [
                    'slug' => 'nullable|string|max:120',
                    'title' => 'required|string|max:200',
                    'category' => 'required|string|max:120',
                    'icon_name' => 'nullable|string|max:60',
                    'short_desc' => 'required|string',
                    'full_desc' => 'required|string',
                    'features' => 'nullable|array',
                    'tech_stack' => 'nullable|array',
                    'metrics' => 'nullable|string|max:150',
                    'ideal_for' => 'nullable|string|max:255',
                    'image_url' => 'nullable|string|max:500',
                    'video_url' => 'nullable|string|max:500',
                    'sort_order' => 'nullable|integer',
                    'is_active' => 'nullable|boolean',
                ],
            ],
            'testimonials' => [
                'model' => Testimonial::class,
                'order' => ['created_at'],
                'desc' => true,
                'rules' => [
                    'author' => 'required|string|max:100',
                    'role' => 'required|string|max:100',
                    'company' => 'nullable|string|max:150',
                    'category' => 'nullable|string|max:100',
                    'quote' => 'required|string|min:5|max:2000',
                    'rating' => 'required|integer|between:1,5',
                    'verified' => 'nullable|boolean',
                    'avatar' => 'nullable|string|max:500',
                ],
            ],
            'media-posts' => [
                'model' => CmsMediaPost::class,
                'order' => ['sort_order', 'id'],
                'rules' => [
                    'title' => 'nullable|string|max:200',
                    'description' => 'nullable|string|max:2000',
                    'media_type' => 'required|in:image,video',
                    'media_url' => 'required|string|max:1000',
                    'thumbnail_url' => 'nullable|string|max:1000',
                    'badge' => 'nullable|string|max:80',
                    'link_url' => 'nullable|string|max:500',
                    'sort_order' => 'nullable|integer',
                    'is_active' => 'nullable|boolean',
                ],
            ],
        ];

        return $map[$resource] ?? null;
    }

    public function index(string $resource)
    {
        $config = $this->getConfig($resource);
        if (!$config) {
            return response()->json(['success' => false, 'message' => 'Unknown resource.'], 404);
        }

        $query = $config['model']::query();
        $direction = !empty($config['desc']) ? 'desc' : 'asc';
        foreach ($config['order'] as $col) {
            $query->orderBy($col, $direction);
        }

        return response()->json([
            'success' => true,
            'data' => $query->get(),
        ]);
    }

    public function store(Request $request, string $resource)
    {
        $config = $this->getConfig($resource);
        if (!$config) {
            return response()->json(['success' => false, 'message' => 'Unknown resource.'], 404);
        }

        $validator = Validator::make($request->all(), $config['rules']);
        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => $validator->errors()->first(),
                'errors' => $validator->errors(),
            ], 422);
        }

        $data = $validator->validated();

        if ($resource === 'ecommerce-systems' && empty($data['slug'])) {
            $data['slug'] = Str::slug($data['title']) . '-' . Str::lower(Str::random(4));
        }

        if ($resource === 'testimonials') {
            $data['client_token'] = 'admin_' . Str::uuid()->toString();
            $data['ip_address'] = $request->ip();
        }

        $item = $config['model']::create($data);

        return response()->json([
            'success' => true,
            'message' => 'Created successfully.',
            'data' => $item,
        ], 201);
    }

    public function update(Request $request, string $resource, int $id)
    {
        $config = $this->getConfig($resource);
        if (!$config) {
            return response()->json(['success' => false, 'message' => 'Unknown resource.'], 404);
        }

        $item = $config['model']::find($id);
        if (!$item) {
            return response()->json(['success' => false, 'message' => 'Item not found.'], 404);
        }

        $validator = Validator::make($request->all(), $config['rules']);
        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => $validator->errors()->first(),
                'errors' => $validator->errors(),
            ], 422);
        }

        $data = $validator->validated();
        $item->update($data);

        return response()->json([
            'success' => true,
            'message' => 'Updated successfully.',
            'data' => $item->fresh(),
        ]);
    }

    public function destroy(string $resource, int $id)
    {
        $config = $this->getConfig($resource);
        if (!$config) {
            return response()->json(['success' => false, 'message' => 'Unknown resource.'], 404);
        }

        $item = $config['model']::find($id);
        if (!$item) {
            return response()->json(['success' => false, 'message' => 'Item not found.'], 404);
        }

        $item->delete();

        return response()->json([
            'success' => true,
            'message' => 'Deleted successfully.',
        ]);
    }
}
