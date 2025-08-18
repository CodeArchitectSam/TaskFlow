import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DataTableViewOptions } from '@/components/ui/data-table-view-options';
import { Table } from '@tanstack/react-table';
import { X } from 'lucide-react';
/* import { priorities, statuses } from '../datatable/data'; */
import { DataTableFacetedFilter } from './data-table-faceted-filter';
import { useContext } from 'react';
import { DataTableContext } from '@/contexts/DataTableContext';

interface DataTableToolbarProps<TData> {
    table: Table<TData>;
}

export function DataTableToolbar<TData>({ table }: DataTableToolbarProps<TData>) {

    const isFiltered = table.getState().columnFilters.length > 0;

    const { filterStructure, setFilters } = useContext(DataTableContext);

    const applyFilters = () => {

        const filters: any = {};

        table.getState().columnFilters.forEach((filter) => {
            if (filter.id && filter.value) {
                filters[filter.id] = filter.value.toString();
            }
        });

        setFilters((prevFilters: any) => ({
            ...filters,
        }));
    };

    return (
        <div className="flex items-center justify-between">
            <div className="flex flex-1 items-center space-x-2">
                {filterStructure && Object.keys(filterStructure).map(
                    (key) => filterStructure[key]['type'] === 'string'  && 
                        <Input
                            key={key}
                            placeholder={'Filter by ' + key.toLowerCase() + '...'}
                            value={table.getColumn(filterStructure[key]['column'])?.getFilterValue() || ''}
                            onChange={(event) => table.getColumn(filterStructure[key]['column'])?.setFilterValue(event.target.value)}
                            className="h-8 w-[150px] lg:w-[250px]"
                        />
                )}
                {/* {table.getColumn('status') && <DataTableFacetedFilter column={table.getColumn('status')} title="Status" options={statuses} />}
                {table.getColumn('priority') && <DataTableFacetedFilter column={table.getColumn('priority')} title="Priority" options={priorities} />} */}
                {/* parse through filters and create DataTableFacetedFilter components */}
                {filterStructure && Object.keys(filterStructure).map(
                    (key) => filterStructure[key]['options'] && <DataTableFacetedFilter key={key} column={table.getColumn(filterStructure[key]['column'])} title={key} options={filterStructure[key]['options']} applyFilters={applyFilters}/>
                )}
                {isFiltered && (
                    <>
                    <Button variant="ghost" onClick={
                        () => {
                            table.resetColumnFilters();
                            setFilters({});
                        }
                    } 
                    className="h-8 px-2 lg:px-3">
                        Reset
                        <X />
                    </Button>
                    <Button variant="destructive" onClick={
                        () => {
                            applyFilters();
                        }
                    } 
                    className="h-8 px-4 lg:px-3">
                        Apply
                    </Button>
                    </>
                )}
            </div>
            <DataTableViewOptions table={table} />
        </div>
    );
}
