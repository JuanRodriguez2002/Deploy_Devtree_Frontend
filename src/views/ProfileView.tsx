import {useForm} from 'react-hook-form'
import ErrorMessage from '../components/ErrorMessage';
import { useQueryClient, useMutation } from '@tanstack/react-query';
import { useEffect } from 'react';
import type { ProfileForm, User } from '../types';
import { updateProfile, uploadImage } from '../api/DevTreeAPI';
import { toast } from 'sonner';

export default function ProfileView() {

    const queryClient = useQueryClient();
    const data : User = queryClient.getQueryData(['user'])!;
    
    console.log(data);  
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<ProfileForm>({
        defaultValues: {
        handle: '',
        description: ''
        }
    })

    const updateProfileMutation = useMutation({
            mutationFn: updateProfile,
            onError: (error) => {
                toast.error(error.message);
            },
            onSuccess: (data) => {
                console.log(data);
                toast.success('Perfil actualizado correctamente.');
                queryClient.invalidateQueries({queryKey: ['user']});
            },
            
    })

    const UploadimageMutation = useMutation({
            mutationFn: uploadImage,
            onError: (error) => {
                toast.error(error.message);
            },
            onSuccess: (data) => {
                
                queryClient.setQueryData(['user'], (prevData: User) => {

                    return {
                        ...prevData,
                        image: data
                    }
                }); 
            },
            
    })


    
    // Aquí sincronizas cuando llegan los datos
    useEffect(() => {
        
        if (data) {
        reset({
            handle: data.handle,
            description: data.description,
        })
        }
    }, [data, reset])


    const handleChange = (e: React.ChangeEvent<HTMLInputElement> ) => {
        
        if (e.target.files) {
            UploadimageMutation.mutate(e.target.files[0])
        }
        
    }

    const handleUserProfileForm = (formData: ProfileForm) => {
        const user : User = queryClient.getQueryData(['user'])!;
        user.description = formData.description;
        user.handle = formData.handle;
        updateProfileMutation.mutate(user);
    }
    return (
        <form 
            className="bg-white p-10 rounded-lg space-y-5"
            onSubmit={handleSubmit(handleUserProfileForm)}
        >
            <legend className="text-2xl text-slate-800 text-center">Editar Información</legend>
            <div className="grid grid-cols-1 gap-2">
                <label
                    htmlFor="handle"
                >Handle:</label>
                <input
                    type="text"
                    className="border-none bg-slate-100 rounded-lg p-2"
                    placeholder="handle o Nombre de Usuario"
                    {...register("handle", { required: "El handle es obligatorio" })}
                />

                {errors.handle && <ErrorMessage>{errors.handle.message}</ErrorMessage>}
            </div>

            <div className="grid grid-cols-1 gap-2">
                <label
                    htmlFor="description"
                >Descripción:</label>
                <textarea
                    className="border-none bg-slate-100 rounded-lg p-2"
                    placeholder="Tu Descripción"
                    {...register("description")}
                />
            </div>

            <div className="grid grid-cols-1 gap-2">
                <label
                    htmlFor="handle"
                >Imagen:</label>
                <input
                    id="image"
                    type="file"
                    name="handle"
                    className="border-none bg-slate-100 rounded-lg p-2"
                    accept="image/*"
                    onChange={handleChange}
                />
            </div>

            <input
                type="submit"
                className="bg-cyan-400 p-2 text-lg w-full uppercase text-slate-600 rounded-lg font-bold cursor-pointer"
                value='Guardar Cambios'
            />
        </form>
    )
}