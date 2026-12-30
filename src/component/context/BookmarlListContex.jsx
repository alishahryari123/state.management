
import React, { createContext, useContext, useState, useEffect } from 'react'


import useFech from '../hooks/useFech'
import axios from 'axios';
import toast from 'react-hot-toast';




const BookmarkContext = createContext()
const BASE_URL = "http://localhost:5000";








function BookmarkListProvider({ children }) {
    const [currentBookmark, setCurrentBookmark] = useState(null);

    const [bookmarks, setBookmarks] = useState([]);
    const [isLoading, setIsLoading] = useState(false);





    const { data: bookmark } = useFech(
        `${BASE_URL}/bookmarks`);

    useEffect(() => {
        if (bookmark) {
            setBookmarks(bookmark);
        }
    }, [bookmark]);



    async function getBookmark(id) {
        setIsLoading(true);
        setCurrentBookmark(null);

        try {
            const { data } = await axios.get(`${BASE_URL}/bookmarks/${id}`);
            setCurrentBookmark(data);


        } catch (error) {
            toast.error(error.message);
        } finally {
            setIsLoading(false);
        }
    }



    async function createBookmark(newBookmark) {

        try {
            const { data } = await axios.post(`${BASE_URL}/bookmarks/`, newBookmark);

            setCurrentBookmark(data);
            setBookmarks((prev) => [...prev, data]);


        } catch (error) {
            toast.error(error.message);
        } finally {
            setIsLoading(false);
        }
    }



    return (
        <BookmarkContext.Provider
            value={{
                isLoading,
                bookmarks,
                currentBookmark,
                getBookmark,
                createBookmark,
            }}>
            {children}
        </BookmarkContext.Provider>
    )
}




export default BookmarkListProvider


export function useBookmark() {
    return useContext(BookmarkContext)
}
