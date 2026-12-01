<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CmsStat extends Model
{
    protected $table = 'cms_stats';

    protected $fillable = [
        'value',
        'suffix',
        'label',
        'description',
        'sort_order',
        'is_active',
    ];

    protected $casts = [
        'value' => 'float',
        'sort_order' => 'integer',
        'is_active' => 'boolean',
    ];
}
