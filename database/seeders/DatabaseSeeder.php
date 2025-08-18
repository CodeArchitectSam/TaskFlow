<?php

namespace Database\Seeders;

use App\Models\Project;
use App\Models\SubTask;
use App\Models\Task;
use App\Models\TimeLog;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    /* public function run(): void
    {
        User::factory()->create([
            'name' => 'Admin',
            'email' => 'a@a.com',
        ]);

        $this->call([
            ProjectSeeder::class,
        ]);

        Task::factory()->count(30)->create()->each(function ($task) {
            //create and attach subtasks
            SubTask::factory()->count(RAND(3, 6))->create([
                'task_id' => $task->id,
            ])->each(function ($subTask) use ($task) {
                //add timelog
                TimeLog::factory()->count(RAND(1, 3))->create([
                    'task_id' => $task->id,
                    'sub_task_id' => $subTask->id,
                ]);
            });
        });

        // For each project, assign priority order to its tasks
        foreach (Project::all() as $project) {
            $tasks = Task::where('project_id', $project->id)->get();
            $priority = 1;
            foreach ($tasks as $task) {
                DB::table('task_priorities')->insert([
                    'project_id' => $project->id,
                    'task_id' => $task->id,
                    'priority' => $priority,
                ]);
                $priority++;

                //set priority for sub tasks
                $subtaskPriority = 1;
                $subTasks = SubTask::where('task_id', $task->id)->get();
                foreach ($subTasks as $subTask) {
                    DB::table('sub_task_priorities')->insert([
                        'task_id' => $task->id,
                        'sub_task_id' => $subTask->id,
                        'priority' => $subtaskPriority,
                    ]);
                    $subtaskPriority++;
                }
            }
        }
    } */

    /* public function run(): void
    {
        User::factory()->create([
            'name' => 'Admin',
            'email' => 'a@a.com',
        ]);

        // Real-world project names
        $projectNames = [
            'Website Redesign',
            'Mobile App Development',
            'E-commerce Store',
            'Marketing Campaign',
            'Internal HR System',
        ];

        foreach ($projectNames as $name) {
            $project = Project::factory()->create([
                'name' => $name,
                'description' => fake()->paragraph(),
                'user_id' => 1,
            ]);

            // Create 15–20 tasks for each project
            $tasks = Task::factory()
                ->count(rand(15, 20))
                ->create([
                    'project_id' => $project->id,
                ]);

            $priority = 1;
            foreach ($tasks as $task) {
                // Assign priority to task
                DB::table('task_priorities')->insert([
                    'project_id' => $project->id,
                    'task_id'   => $task->id,
                    'priority'  => $priority,
                ]);
                $priority++;

                // Create 3–6 subtasks for each task
                $subTasks = SubTask::factory()
                    ->count(rand(3, 6))
                    ->create([
                        'task_id' => $task->id,
                    ]);

                $subtaskPriority = 1;
                foreach ($subTasks as $subTask) {
                    DB::table('sub_task_priorities')->insert([
                        'task_id'    => $task->id,
                        'sub_task_id'=> $subTask->id,
                        'priority'   => $subtaskPriority,
                    ]);
                    $subtaskPriority++;

                    // Create 1–3 timelogs per subtask
                    TimeLog::factory()
                        ->count(rand(1, 3))
                        ->create([
                            'task_id'     => $task->id,
                            'sub_task_id' => $subTask->id,
                        ]);
                }
            }
        }
    } */

    public function run(): void
    {
        User::factory()->create([
            'name' => 'Admin',
            'email' => 'a@a.com',
        ]);

        // Predefined projects with tasks & subtasks
        $projects = [
            [
                'name' => 'Website Redesign',
                'description' => 'Revamp the company website with a modern UI, responsive design, and updated content.',
                'tasks' => [
                    'Design new homepage layout',
                    'Implement responsive header and footer',
                    'Migrate old blog posts',
                    'Integrate contact form with email',
                    'Optimize images and assets',
                    'Set up SEO meta tags',
                    'Deploy to production server',
                ]
            ],
            [
                'name' => 'Mobile App Development',
                'description' => 'Build a cross-platform mobile app for task management with offline sync.',
                'tasks' => [
                    'Set up project structure in React Native',
                    'Create login & registration screens',
                    'Implement offline task storage',
                    'Integrate push notifications',
                    'Add dark mode support',
                    'Test app on Android & iOS',
                    'Publish app to Play Store and App Store',
                ]
            ],
            [
                'name' => 'E-Commerce Store',
                'description' => 'Develop an online store with product listings, checkout, and payment gateway.',
                'tasks' => [
                    'Design product catalog page',
                    'Implement shopping cart functionality',
                    'Set up Stripe & PayPal payments',
                    'Create admin dashboard for products',
                    'Add customer reviews system',
                    'Integrate order email notifications',
                    'Perform load testing',
                ]
            ],
            [
                'name' => 'CRM System Upgrade',
                'description' => 'Upgrade CRM system with new reporting module and role-based access.',
                'tasks' => [
                    'Refactor database schema',
                    'Develop reporting dashboard',
                    'Implement role-based permissions',
                    'Migrate old user data',
                    'Write API documentation',
                    'Train employees on new system',
                ]
            ],
            [
                'name' => 'Marketing Campaign Automation',
                'description' => 'Automate email and social media marketing campaigns.',
                'tasks' => [
                    'Set up email templates',
                    'Integrate Mailchimp API',
                    'Schedule weekly newsletters',
                    'Automate social media posts',
                    'Track analytics with Google Data Studio',
                    'A/B test subject lines',
                ]
            ],
        ];

        foreach ($projects as $projectData) {
            $project = Project::create([
                'name' => $projectData['name'],
                'description' => $projectData['description'],
                'user_id' => 1,
            ]);

            $priority = 1;
            foreach ($projectData['tasks'] as $taskTitle) {
                $task = Task::create([
                    'project_id' => $project->id,
                    'title' => $taskTitle,
                    'description' => "Work on: {$taskTitle}",
                    'status' => rand(0, 1) ? 'in_progress' : 'completed',
                    'start_date' => now()->subDays(rand(5, 30)),
                    'end_date' => now()->addDays(rand(5, 60)),
                ]);

                DB::table('task_priorities')->insert([
                    'project_id' => $project->id,
                    'task_id' => $task->id,
                    'priority' => $priority++,
                ]);

                // Subtasks (2–4 per task)
                $subtaskPriority = 1;
                for ($i = 1; $i <= rand(2, 4); $i++) {
                    $subTask = SubTask::create([
                        'task_id' => $task->id,
                        'title' => $taskTitle . " - Step {$i}",
                        'completed' => rand(0, 1),
                    ]);

                    DB::table('sub_task_priorities')->insert([
                        'task_id' => $task->id,
                        'sub_task_id' => $subTask->id,
                        'priority' => $subtaskPriority++,
                    ]);

                    // Add 1–5 time logs for each subtask
                    for ($j = 0; $j < rand(1, 5); $j++) {
                        // Pick a random day within the last 30 days
                        $day = now()->subDays(rand(0, 30));

                        // Work hours between 8 AM and 6 PM
                        $startHour = rand(8, 17);
                        $startMinute = rand(0, 59);

                        $startTime = $day->copy()->setTime($startHour, $startMinute);

                        // Duration between 30 mins and 3 hours
                        $endTime = (clone $startTime)->addMinutes(rand(30, 180));

                        // Ensure it doesn't go beyond the same day (11:59 PM cap)
                        $endTime = $endTime->lessThanOrEqualTo($startTime->copy()->endOfDay())
                            ? $endTime
                            : $startTime->copy()->endOfDay();

                        TimeLog::create([
                            'task_id' => $task->id,
                            'sub_task_id' => $subTask->id,
                            'start_time' => $startTime,
                            'end_time' => $endTime,
                        ]);
                    }
                }
            }
        }
    }
}
