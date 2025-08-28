import * as http from "http";


import {getFilterEpisodes, getListEpisodes} from './controlers/podcast-controlerrs'
import { Routes } from "./routes/routes";
import { httpMethod } from "./utils/http-methods";



export const app =async(request: http.IncomingMessage, response: http.ServerResponse)=> 
    {
      const baseUrl =request.url?.split("?")[0]

      //listar podcast

      if(request.method === httpMethod.GET && baseUrl === Routes.LIST){
          await  getListEpisodes(request, response)
        }

      if(request.method === httpMethod.GET && baseUrl === Routes.EPISODE) {
        await getFilterEpisodes(request, response)
      }



}