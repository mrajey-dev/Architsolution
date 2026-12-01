<?php

namespace Database\Seeders;

use App\Models\Testimonial;
use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class TestimonialSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $defaultTestimonials = [
            [
                'author' => 'Marcus Vance',
                'role' => 'CTO',
                'company' => 'Fintech Cloud',
                'quote' => 'Arch IT Solution delivered our web platform on time with exceptional performance and clean architecture.',
                'rating' => 5,
                'avatar' => 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
                'client_token' => 'system_seed_1_' . Str::random(20),
                'created_at' => Carbon::now()->subDays(5),
                'updated_at' => Carbon::now()->subDays(5),
            ],
            [
                'author' => 'Elena Rostova',
                'role' => 'Head of Product',
                'company' => 'Pulse Healthcare',
                'quote' => 'The team transformed our complex workflow into a fast, intuitive portal. Highly recommended.',
                'rating' => 5,
                'avatar' => 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
                'client_token' => 'system_seed_2_' . Str::random(20),
                'created_at' => Carbon::now()->subDays(3),
                'updated_at' => Carbon::now()->subDays(3),
            ],
            [
                'author' => 'David Kim',
                'role' => 'VP of Engineering',
                'company' => 'Nexus Dynamics',
                'quote' => 'Unmatched cloud scalability and high security standards. Arch IT is our go-to technology partner.',
                'rating' => 5,
                'avatar' => 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
                'client_token' => 'system_seed_3_' . Str::random(20),
                'created_at' => Carbon::now()->subDays(1),
                'updated_at' => Carbon::now()->subDays(1),
            ],
        ];

        foreach ($defaultTestimonials as $data) {
            Testimonial::firstOrCreate(
                ['author' => $data['author'], 'company' => $data['company']],
                $data
            );
        }
    }
}
