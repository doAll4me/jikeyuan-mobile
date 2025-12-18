import { http } from "@/utils"
import  type {ResType}  from "./shared"//导入泛型

// 2.定义具体的接口类型
export type ChannelItem={
    id:number,
    name:string
}
type ChannelRes={
    channels:ChannelItem[]
}


// 请求频道列表函数封装、导出
export function fetchChannelAPI(){
    return http.request<ResType<ChannelRes>>({
        url:'/channels'
    })
}

// 请求内容列表数据
type ListItem={
    aet_id:string,
    title:string,
    aut_id:string,
    comm_count:number,
    pubdate:string,
    aut_name:string,
    is_top:number,
    cover:{
        type:string,
        images:string[]
    }
}
export type ListRes={
    results:ListItem[],
    pre_timestamp:string
}
type ReqParams={
    channel_id:string,
    timestamp:string
}
export function fetchListAPI(params:ReqParams){
    return http.request<ResType<ListRes>>({
        url:'/articles',
        params
    })
}