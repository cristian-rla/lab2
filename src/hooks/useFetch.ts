import {useEffect, useState} from 'react'

export const useFetch = <T,>(url : string): {data:T | null, isLoading:boolean, hasError:boolean | null} => {
    const [state, setState] = useState({
        data: null, 
        isLoading:true, 
        hasError:null
    })

    const getFetch = async () => {
        setState({...state, isLoading:true,
        });

        fetch(url)
        .then(resp => resp.json())
        .then(data => {
            setState({data,
                isLoading: false, 
                hasError:null
            })
        });

    
    }
    useEffect(() => {getFetch()}, [url])

    return (
        {
            data:state.data,
            isLoading:state.isLoading,
            hasError:state.hasError
        }
    )
}

export const useFetchMio = <T,>(url : string) : {data : T | null, isLoading: boolean, hasError: boolean | null} => {
    const [state, setState] = useState({
        data : null,
        isLoading : true, 
        hasError : null
    })

    const getFetch = async () => {
        fetch(url)
        .then(response => response.json())
        .then(data => setState({
            data,
            isLoading:false,
            hasError: null
        }))
    }

    useEffect(() => {
        getFetch();
    }, [url])

    return {
        data: state.data,
        isLoading: state.isLoading,
        hasError: state.hasError
    }
}