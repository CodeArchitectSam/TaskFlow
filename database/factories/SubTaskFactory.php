<?php

namespace Database\Factories;

use App\Models\Task;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\SubTask>
 */
class SubTaskFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => $this->faker->sentence(),
            'task_id' => Task::inRandomOrder()->first()->id ?? 1, // Fallback to task ID 1 if no tasks exist
            'completed' => $this->faker->boolean(50), // 50% chance of being completed
        ];
    }
}
