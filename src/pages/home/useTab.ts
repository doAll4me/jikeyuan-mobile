// 封装自定义hook函数
import { useState,useEffect  } from "react"
import { fetchChannelAPI  } from "@/apis/list"
import type {ChannelItem}from "@/apis/list"

export function useTabs(){
    const[channels,setChannels]=useState<ChannelItem[]>([])
    
    // 获取频道数据
    useEffect(()=>{
        const getChannels=async()=>{
            try {
                const res=await fetchChannelAPI()
                setChannels(res.data.data.channels)
            } catch (error) {
                console.error(error)
                throw new Error('fetch channels error')
            }
        }
        getChannels()
    },[])

    return {
        channels,
    }
}
