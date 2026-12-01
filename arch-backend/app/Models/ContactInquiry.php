<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContactInquiry extends Model
{
    protected $table = 'contact_inquiries';

    protected $fillable = [
        'reference_id',
        'name',
        'email',
        'phone',
        'company',
        'service',
        'project_details',
        'source',
        'status',
        'admin_notes',
        'ip_address',
    ];
}
