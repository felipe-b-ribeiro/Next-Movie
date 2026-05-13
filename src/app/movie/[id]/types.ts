export type paramsType = {
    params: Promise<{
        id: string
    }>,
    searchParams?: {
    [key: string]: string | string[] | undefined;
    };
}

export type dataType = {
    genres: {id: number, name: string}[],
    id: number,
    homepage: string,
    imdb_id: number,
    title: string,
    vote_average: number,
    tagline: string,
    runtime: number,
    vote_count: number,
    poster_path: string,
    release_date: string,
    overview: string,
    production_companies: {id: number, name: string, logo_path: string, origin_country: string}[],
    video: boolean,
    videos: {
        results: {
            key: string,
            name: string,
            site: string,
            type: string
        }[]
    }

}