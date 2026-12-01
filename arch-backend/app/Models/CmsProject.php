<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CmsProject extends Model
{
    protected $table = 'cms_projects';

    protected $fillable = [
        'group_type',
        'name',
        'role',
        'url',
        'avatar',
        'image_url',
        'video_url',
        'tag',
        'status_label',
        'project_title',
        'metrics',
        'impact',
        'tech',
        'sort_order',
        'is_active',
    ];

    protected $casts = [
        'tech' => 'array',
        'sort_order' => 'integer',
        'is_active' => 'boolean',
    ];
}
