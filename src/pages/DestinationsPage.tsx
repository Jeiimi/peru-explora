import { useMemo, useState } from "react";
import DestinationCard from "../components/DestinationCard";
import { destinations } from "../data/destinations";
import type { DestinationCategory } from "../types/destination.types";

type CategoryFilter = DestinationCategory | "Todas";

export default function DestinationsPage() {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("Todas");

  const filteredDestinations = useMemo(() => {
    const normalizedSearch = searchText
      .trim()
      .toLowerCase();

    return destinations.filter((destination) => {
      const matchesSearch =
        destination.name
          .toLowerCase()
          .includes(normalizedSearch) ||
        destination.region
          .toLowerCase()
          .includes(normalizedSearch);

      const matchesCategory =
        selectedCategory === "Todas" ||
        destination.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchText, selectedCategory]);

  function clearFilters() {
    setSearchText("");
    setSelectedCategory("Todas");
  }

  return (
    <div className="page">
      <div className="container">
        <div className="page-heading">
          <h1>Destinos turísticos</h1>

          <p>
            Explora algunos de los lugares más conocidos del
            Perú.
          </p>
        </div>

        <section className="filters">
          <div className="filters__field">
            <label htmlFor="destination-search">
              Buscar destino
            </label>

            <input
              id="destination-search"
              type="search"
              placeholder="Ejemplo: Cusco o Machu Picchu"
              value={searchText}
              onChange={(event) =>
                setSearchText(event.target.value)
              }
            />
          </div>

          <div className="filters__field">
            <label htmlFor="category-filter">
              Categoría
            </label>

            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(event) =>
                setSelectedCategory(
                  event.target.value as CategoryFilter,
                )
              }
            >
              <option value="Todas">Todas</option>
              <option value="Historia">Historia</option>
              <option value="Naturaleza">Naturaleza</option>
              <option value="Aventura">Aventura</option>
              <option value="Cultura">Cultura</option>
            </select>
          </div>

          <button
            className="button button--secondary filters__button"
            type="button"
            onClick={clearFilters}
          >
            Limpiar filtros
          </button>
        </section>

        <p className="results-count">
          Resultados encontrados:{" "}
          <strong>{filteredDestinations.length}</strong>
        </p>

        {filteredDestinations.length === 0 ? (
          <div className="empty-state">
            <h2>No encontramos destinos</h2>

            <p>
              Prueba escribiendo otro nombre o seleccionando
              otra categoría.
            </p>

            <button
              className="button"
              type="button"
              onClick={clearFilters}
            >
              Mostrar todos
            </button>
          </div>
        ) : (
          <div className="destinations-grid">
            {filteredDestinations.map((destination) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}