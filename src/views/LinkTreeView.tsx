import {useEffect, useState} from 'react'
import {social} from '../data/social'
import DevTreeInput from '../components/DevTreeInput';
import { isValidUrl } from '../utils';
import { toast } from 'sonner';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateProfile } from '../api/DevTreeAPI';
import type { SocialNetworks, User } from '../types';

export default function LinkTreeView() {

  const [devTreeLinks, setDevTreeLinks] = useState(social);

  const queryClient = useQueryClient();
  const user: User = queryClient.getQueryData(['user'])!;
  

  const { mutate } = useMutation({
    mutationFn: updateProfile,
    onError: (error) => {      
      toast.error(error.message);
    },
    onSuccess: () => {      
      toast.success('Perfil actualizado correctamente.');
    }
  })

  useEffect(() => {
    const updatedData = devTreeLinks.map(item => {
      const userLinks = JSON.parse(user.links).find((link: SocialNetworks )=> link.name === item.name);
      if(userLinks){
        return{
          ...item,
          url: userLinks.url,
          enabled: userLinks.enabled
        }
      }
      return item;
    });
    setDevTreeLinks(updatedData);
  }, [])

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const updatedLinks = devTreeLinks.map(link => link.name === e.target.name ? {...link, url: e.target.value} : link);
    setDevTreeLinks(updatedLinks);
  }

  const links : SocialNetworks[] = JSON.parse(user.links);
  const handleEnableLink = (socialNetwork: string) => {
    const updateLinks = devTreeLinks.map(link => {
      if(link.name === socialNetwork) {
        if(isValidUrl(link.url)){
          return {...link, enabled: !link.enabled} 
        }else{
          toast.error('Url no valida.');
        }
        
      }
      return link;
    });

    setDevTreeLinks(updateLinks);

    let updatedItems: SocialNetworks[] = [];
    const selectedSocialNetwork = updateLinks.find(link => link.name === socialNetwork);
    if (selectedSocialNetwork?.enabled ) {

      const id = links.filter(link => link.id).length + 1
      if (links.some(link => link.name === socialNetwork)) {
        
        updatedItems = links.map(link =>{
          if ( link.name === socialNetwork){
            return {
              ...link,
              enabled: true,
              id
            }
          }else{
            return link;
          }
        })

      }else{

        const newItem = {
          ...selectedSocialNetwork,
          id
        }
        updatedItems = [...links, newItem];

      }
      
      
    }else{
      const indexToUpdate = links.findIndex(link => link.name === socialNetwork);
      updatedItems = links.map(link => {
        if(link.name === socialNetwork){
          return{
            ...link,
            enabled: false,
            id: 0
          }
        } else if(link.id > indexToUpdate && (indexToUpdate !== 0 && link.id === 1)) {
          return {
            ...link,
            id: link.id - 1
          }
        }else{
          return link;
        }
      })
      console.log('index to update', indexToUpdate)
    }
    console.log('updated items', updatedItems)

    //almacenar en la base de datos 
    queryClient.setQueryData(['user'], (prevData: User) => {
      
      return {
        ...prevData,
        links: JSON.stringify(updatedItems)
      }
    })
  }

  return (
    <>
      <div className='space-y-5'>
        {devTreeLinks.map(item =>(
          <DevTreeInput
            key={item.name}
            item={item}
            handleUrlChange={handleUrlChange}
            handleEnableLink={handleEnableLink}
          />
        ))}

        <button
        className='bg-cyan-400 p-2 text-lg w-full uppercase text-slate-600 rounded-lg font-bold'
        onClick={() => mutate(queryClient.getQueryData(['user'])!)}
        >Guardar Cambion</button>
      </div>
    </>
  )
}