import React, { createContext, useContext, useState, useEffect } from 'react'

import useFech from '../hooks/useFech'
import axios from 'axios';
import toast from 'react-hot-toast';






const BookmarkContext = createContext()
const BASE_URL = "http://localhost:5000";




function BookmarkListProvider({ children }) {
    const [currentBookmark, setCurrentBookmark] = useState(null);
    const [isLoadingCurrentBookmark, setIsLoadingCurrentBookmark] = useState(false);
    const [bookmarks, setBookmarks] = useState([]);



    const { isLoading, data: bookmark } = useFech(
        `${BASE_URL}/bookmarks`);
    useEffect(() => {
        if (bookmark) {
            setBookmarks(bookmark);
        }
    }, [bookmark]);

    async function getBookmark(id) {
        setCurrentBookmark(true);
        setCurrentBookmark(null);
        try {
            const { data } = await axios.get(`${BASE_URL}/bookmarks/${id}`);
            setIsLoadingCurrentBookmark(data);

        } catch (error) {
            toast.error(error.message);
        } finally {
            setIsLoadingCurrentBookmark(false);
        }
    }


    return (
        <BookmarkContext.Provider
            value={{
                isLoading,
                bookmarks,
                currentBookmark,
                getBookmark,
                isLoadingCurrentBookmark, 
            }}>
            {children}
        </BookmarkContext.Provider>
    )
}


export default BookmarkListProvider

export function useBookmark() {
    return useContext(BookmarkContext)
}