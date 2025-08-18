import { Button } from '@/components/ui/button'
import { Head, Link } from '@inertiajs/react'
import { List } from 'lucide-react'

const TaskDetailTitle = () => {
    return (
        <div>
            <Head title="Tasks" />
            <div className="w-full mx-auto p-4">
                <div className="mb-4 flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Task Detail</h1>
                    <Link href="/tasks">
                        <Button className="cursor-pointer" variant={"outline"}>
                            <List className="h-4 w-4" />
                            Task List
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default TaskDetailTitle