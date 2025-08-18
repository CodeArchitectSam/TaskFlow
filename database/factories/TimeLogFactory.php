<?php

namespace Database\Factories;

use App\Models\Task;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\TimeLog>
 */
class TimeLogFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        // Assuming you have Task and SubTask factories defined
        $task = Task::inRandomOrder()->first() ?? Task::factory()->create();
        $subTaskId = $task->subTasks()->inRandomOrder()->first()?->id ?? null;

        //start time and end time must be less than two hours
        $startTime = $this->faker->dateTimeBetween('-1 week', '+1 week');
        $tempTime = clone $startTime;
        $endTime = $this->faker->dateTimeBetween($startTime, $tempTime->modify('+' . rand(30, 60) . ' minutes'));
        return [
            'task_id' => $task->id,
            'sub_task_id' => $subTaskId,
            'start_time' => $startTime,
            'end_time' => $endTime,
        ];
    }
}
