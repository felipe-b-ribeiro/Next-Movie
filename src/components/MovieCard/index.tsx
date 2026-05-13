import Image from "next/image";
import { useRouter } from "next/navigation";
import type { KeyboardEvent, MouseEvent } from "react";
import { FaStar } from "react-icons/fa";
import ExpandableOverview from "./ExpandableOverview";
import { SC_MovieCard } from "./styles";

type movieType = {
  id: number;
  title: string;
  vote_average: number;
  poster_path: string;
  release_date: string;
  overview: string;
};

type movieCardType = {
  movieProps: movieType;
  hasMoved: boolean;
  isDragging: boolean;
};

const MovieCard = ({ movieProps, hasMoved, isDragging }: movieCardType) => {
  
  const router = useRouter();

  const handleClick = (e: MouseEvent | KeyboardEvent) => {
    if (hasMoved || isDragging) {
      e.preventDefault();
      return;
    }
    router.push(`/movie/${movieProps.id}`);
  };
  
  return (
    <SC_MovieCard>
      <button className="img-wrapper" onClick={handleClick} type='button' tabIndex={0} onKeyDown={handleClick}>
        <Image
          src={`https://image.tmdb.org/t/p/w500${movieProps.poster_path}`}
          alt={`Poster do filme ${movieProps.title}`}
          width={200}
          height={300}
          draggable={false}
        />
        <div className="vote-avg">
            <span><FaStar color="#F5C518" size={12} />{movieProps.vote_average.toFixed(1)}/10</span>
        </div>
      </button>
      <h4 className="movie-title">{movieProps.title}</h4>
      <h5 className="release-date">{movieProps.release_date.split("-").reverse().join("/")}</h5>
      <ExpandableOverview overview={movieProps.overview}/>
    </SC_MovieCard>
  );
};

export default MovieCard;
