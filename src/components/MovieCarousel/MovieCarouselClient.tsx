"use client";

import type { MouseEvent, WheelEvent } from "react";
import { useRef, useState } from "react";
import MovieCard from "../MovieCard";
import { SC_MovieCarousel } from "./styles";

type movieType = {
  id: number;
  title: string;
  vote_average: number;
  vote_count: number;
  poster_path: string;
  release_date: string;
  overview: string;
};

const MovieCarouselClient = ({ movies }: { movies: movieType[] }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const [initialMousePosition, setInitialMousePosition] = useState(0);
  const [initialScrollPosition, setInitialScrollPosition] = useState(0);

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    setIsDragging(true);
    setHasMoved(false);
    setInitialMousePosition(e.pageX);
    setInitialScrollPosition(containerRef.current.scrollLeft);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    e.preventDefault();

    const distanceMoved = Math.abs(e.pageX - initialMousePosition);

    if (distanceMoved > 5) setHasMoved(true);

    const distance = e.pageX - initialMousePosition;
    if (!containerRef.current) return;
    containerRef.current.scrollLeft = initialScrollPosition - distance;
  };

  const handleMouseUp = () => {
    if (!containerRef.current) return;
    setIsDragging(false);
  };

   const handleWheel = (e: WheelEvent<HTMLDivElement>) => {
    if (containerRef.current) {
      e.preventDefault();
      
      containerRef.current.scrollLeft += e.deltaY;
      
    }
  };

  return (
      <SC_MovieCarousel
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
      >
        {movies.map((movie: movieType) => (
          <MovieCard key={movie.id} movieProps={movie} hasMoved={hasMoved} isDragging={isDragging} />
        ))}
      </SC_MovieCarousel>
  );
};

export default MovieCarouselClient;
