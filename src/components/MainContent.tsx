import { useEffect, useState } from "react";
import { useFilter } from "./FilterContext";
import { Tally3 } from "lucide-react";
import axios from "axios";
import BookCard from "./BookCard";

const filterItems = ["Cheap", "Expensive", "Popular"]

const MainContent = () => {
    const { searchQuery, selectedCategory, minPrice, maxPrice, keyword } = useFilter();
    const [products, setProducts] = useState<any[]>([]);
    const [filter, setFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const itemsPerPage = 12;

    useEffect(() => {
        let url = `https://dummyjson.com/products?limit=${itemsPerPage}&skip=${(currentPage - 1) * itemsPerPage}`
        if (keyword) {
            url = `https://dummyjson.com/products/search?q=${keyword}`;
        }

        axios.get(url)
            .then(res => {
                console.log(res.data)
                setProducts(res.data.products);
            })
            .catch((error) => console.log("Error", error))



    }, [keyword, currentPage])

    const getFilteredProducts = () => {
        let filteredProducts = products;
        if (selectedCategory) {
            filteredProducts = filteredProducts.filter((products) => products.category === selectedCategory)
            console.log("Filter working", filteredProducts)

        }

        if (minPrice !== undefined) {
            filteredProducts = filteredProducts.filter(
                (product) => product.price >= minPrice
            );
            console.log("Filter working", filteredProducts)

        }

        if (maxPrice !== undefined) {
            filteredProducts = filteredProducts.filter(
                (product) => product.price <= maxPrice
            );
            console.log("Filter working", filteredProducts)

        }

        if (searchQuery) {
            filteredProducts = filteredProducts.filter((product) =>
                product.title.toLowerCase().includes(searchQuery.toLowerCase())
            );
            console.log("Filter working", filteredProducts)

        }

        switch (filter) {
            case "expensive":
                return filteredProducts.sort((a, b) => b.price - a.price);
            case "cheap":
                return filteredProducts.sort((a, b) => a.price - b.price);
            case "popular":
                return filteredProducts.sort((a, b) => b.rating - a.rating);
            default:
                return filteredProducts;
        }


        return filteredProducts
    }

    let filteredProducts = getFilteredProducts()

    const totalProducts = 100;
    const totalPages = Math.ceil(totalProducts / itemsPerPage);

    const handlePageChange = (page: number) => {
        if (page > 0 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    const getPaginationButtons = () => {
        const buttons: number[] = [];
        let startPage = Math.max(1, currentPage - 2);
        let endPage = Math.min(totalPages, currentPage + 2);

        if (currentPage - 2 < 1) {
            endPage = Math.min(totalPages, endPage + (2 - (currentPage - 1)));
        }
        if (currentPage + 2 > totalPages) {
            startPage = Math.max(1, startPage - (2 - (totalPages - currentPage)));
        }

        for (let page = startPage; page <= endPage; page++) {
            buttons.push(page);
        }

        return buttons;
    };

    return (
        < section className="xl:w-[55rem] lg:w-[55rem] sm:w-[40rem] xs:w-[20rem] p-5" >
            <div className="mb-5">
                <div className="flex flex-col sm:flex-row justify-between items-center">
                    <div className="relative mb-5 mt-5">
                        <button
                            onClick={() => setDropdownOpen(!dropdownOpen)}
                            className="border px-4 py-2 rounded-full flex items-center"
                        >
                            <Tally3 className="mr-2" />
                            {filter === "all"
                                ? "Filter"
                                : filter.charAt(0).toUpperCase() + filter.slice(1)}
                        </button>
                        {dropdownOpen && (
                            <div className="absolute bg-white border border-gray-300 rounded mt-2 w-full sm:w-40">
                                {filterItems.map((item, key) => (
                                    <button
                                        key={key}
                                        onClick={() => {
                                            setFilter(item.toLowerCase())
                                            setDropdownOpen(false)
                                        }}
                                        className="block px-4 py-2 w-full text-left hover:bg-gray-200"
                                    >
                                        {item}
                                    </button>

                                ))}

                            </div>
                        )}
                    </div>
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-3 md:grid-cols-4 gap-5">

                    {
                        filteredProducts.length > 0 ?

                            filteredProducts.map((product) => (
                                <BookCard
                                    key={product.id}
                                    id={product.id}
                                    title={product.title}
                                    image={product.thumbnail}
                                    price={product.price}
                                />
                            ))

                            :

                            <h2>No products</h2>

                    }
                </div>


                <div className="flex flex-col sm:flex-row justify-between items-center mt-5">
                    <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="border px-4 py-2 mx-2 rounded-full"
                    >
                        Previous
                    </button>

                    <div className="flex flex-wrap justify-center">
                        {getPaginationButtons().map((page) => (
                            <button
                                key={page}
                                onClick={() => handlePageChange(page)}
                                className={`border px-4 py-2 mx-1 rounded-full ${page === currentPage ? "bg-black text-white" : ""
                                    }`}
                            >
                                {page}
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="border px-4 py-2 mx-2 rounded-full"
                    >
                        Next
                    </button>
                </div>

            </div>
        </section >
    )
}

export default MainContent