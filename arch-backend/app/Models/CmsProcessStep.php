<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CmsProcessStep extends Model
{
    protected $table = 'cms_process_steps';

    protected $fillable = [
        'number',
        'title',
        'description',
        'icon_name',
        'sort_order',
        'is_active',
    ];

    protected $casts = [
        'sort_order' => 'integer',
        'is_active' => 'boolean',
    ];
}
