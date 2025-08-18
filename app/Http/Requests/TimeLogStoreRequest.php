<?php

namespace App\Http\Requests;

use Carbon\Carbon;
use Illuminate\Foundation\Http\FormRequest;

class TimeLogStoreRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation()
    {
        // Replace 'T' with space in datetime strings
        $this->merge([
            'start_time' => str_replace('T', ' ', $this->start_time),
            'end_time' => str_replace('T', ' ', $this->end_time)
        ]);
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            //either task_id or sub_task_id must be present in the request
            'task_id' => 'nullable|exists:tasks,id',
            'sub_task_id' => 'nullable|exists:sub_tasks,id',
            'start_time' => 'required|date_format:Y-m-d H:i',
            'end_time' => [
                'required',
                'date_format:Y-m-d H:i',
                'after_or_equal:start_time',
                function ($attribute, $value, $fail) {
                    if (Carbon::parse($this->start_time)->format('Y-m-d') !== 
                        Carbon::parse($value)->format('Y-m-d')) {
                        $fail('The end time must be on the same day as the start time.');
                    }
                },
            ],
        ];
    }

    public function messages()
    {
        return [
            'start_time.required' => 'The start time field is required',
            'start_time.date_format' => 'Invalid date format. Use YYYY-MM-DD HH:MM',
            'end_time.required' => 'The end time field is required',
            'end_time.date_format' => 'Invalid date format. Use YYYY-MM-DD HH:MM',
            'end_time.after_or_equal' => 'The end time must be on the same day as the start time',
        ];
    }
}
