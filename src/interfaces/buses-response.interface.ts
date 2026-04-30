export interface BusesResponse {
    content:          Bus[];
    empty:            boolean;
    first:            boolean;
    last:             boolean;
    number:           number;
    numberOfElements: number;
    pageable:         Pageable;
    size:             number;
    sort:             Sort;
    totalElements:    number;
    totalPages:       number;
}

export interface Bus {
    id:              number;
    numeroBus:       string;
    placa:           string;
    caracteristicas: string;
    marcaNombre:     string;
}

export interface Pageable {
    offset:     number;
    pageNumber: number;
    pageSize:   number;
    paged:      boolean;
    sort:       Sort;
    unpaged:    boolean;
}

export interface Sort {
    empty:    boolean;
    sorted:   boolean;
    unsorted: boolean;
}
