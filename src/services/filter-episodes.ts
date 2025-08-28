import { repositoryPodcast } from "../repositories/podcast-repositorie"
import { PodcastTransferModel } from "../models/Podcast-Transfer-Model"
import { StatusCode } from "../utils/status-code"



export const serviceFilterEpisodes = async(
    podcastName:string | undefined): Promise<PodcastTransferModel>=>{
     
    //define a interface de retorno
        let reponseFormat: PodcastTransferModel ={
        statusCode: 0,
        body:[]
    }

   //buscando os dados
    const queryString = podcastName?.split("?p=")[1]|| ""
    const data= await repositoryPodcast(queryString)

    //verifico se tem conteúdo
    
    reponseFormat.statusCode = 
    data.length !== 0 ? StatusCode.OK:StatusCode.NoContent
    
    reponseFormat.body=data
    
    return reponseFormat
}