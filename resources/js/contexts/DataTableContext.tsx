import { createContext, ReactNode, useState } from 'react';

interface DataTableContextType {
    data: any[];
    setData: (data: any[]) => void;
    pagination: {
        currentPage: number;
        lastPage: number;
        perPage: number;
    };
    setPagination: (pagination: any) => void;
    rowsPerPage: number;
    setRowsPerPage: (rowsPerPage: number) => void;
    fetchData: (page: number) => Promise<void>;
    filterStructure: any;
    filters: any;
    setFilters: (filters: any) => void;
    sorting: any[];
    setSorting: (sorting) => void;
}

export const DataTableContext = createContext<DataTableContextType>({
    data: [],
    setData: () => { },
    pagination: { currentPage: 0, lastPage: 1, perPage: 10 },
    setPagination: () => { },
    rowsPerPage: 10,
    setRowsPerPage: () => { },
    fetchData: async () => { },
    filterStructure: {},
    filters: {},
    setFilters: () => { },
    sorting: [],
    setSorting: () => { },
});

export const DataTableProvider = ({
    children,
    initialUrl,
    filterStructure,
    filters,
    setFilters,
}: {
    children: ReactNode;
    initialUrl: string;
    filterStructure: any;
    filters: any;
    setFilters: any;
}) => {
    const [data, setData] = useState([]);
    const [pagination, setPagination] = useState({
        currentPage: 0,
        lastPage: 1,
        perPage: 10,
        total: 0,
    });
    const [rowsPerPage, setRowsPerPage] = useState(0);
    const [sorting, setSorting] = useState([]);

    const fetchData = async (page: number, url: string) => {

        const queryParams = new URLSearchParams(filters).toString();

        let sortParams = '';
        if (sorting.length > 0) {
            sortParams = sorting.map((sort) => `${sort.id}:${sort.desc ? 'desc' : 'asc'}`).join(',');
        }

        const perPage = pagination.perPage;
        url = `${url}?page=${page}&rowsPerPage=${perPage}` + (queryParams ? `&${queryParams}` : '') + (sortParams ? `&sort=${sortParams}` : '');

        const response = await fetch(url);
        const result = await response.json();
        setData(result.data);
        setPagination({
            currentPage: result.current_page,
            lastPage: result.last_page,
            perPage: result.per_page,
            total: result.total,
        });
    };

    return (
        <DataTableContext.Provider
            value={{
                data,
                setData,
                pagination,
                setPagination,
                rowsPerPage,
                setRowsPerPage,
                fetchData: (page) => fetchData(page, initialUrl),
                filterStructure,
                filters,
                setFilters: (filters) => {
                    setFilters(filters);
                },
                sorting,
                setSorting: (sorting: any) => {
                    setSorting(sorting);
                },
            }}
        >
            {children}
        </DataTableContext.Provider>
    );
};
