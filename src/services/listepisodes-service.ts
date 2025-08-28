import { PodcastTransferModel } from "../models/Podcast-Transfer-Model"
import { repositoryPodcast } from "../repositories/podcast-repositorie"
import { StatusCode } from "../utils/status-code"

export const serviceListEpisodes = async (): Promise<PodcastTransferModel>=>{ 
    
    //defino contrato
    let reponseFormat:PodcastTransferModel ={
            statusCode: 0,
            body:[]
        }
    
    
    const data = await repositoryPodcast()

    //verifico o tipo de resposta
    reponseFormat= {
        statusCode:data.length !== 0 ? StatusCode.OK:StatusCode.NoContent, 
        body:data,
    }
         
    reponseFormat.statusCode = 
        data.length !== 0 ? StatusCode.OK:StatusCode.NoContent
        
        reponseFormat.body=data
        
        
    return reponseFormat
    }