import type { SocialNetworks, userHandle } from "../types"

type handleDataProps = {
    data: userHandle
}

export default function HandleData({ data }: handleDataProps) {
    const links: SocialNetworks[] = JSON.parse(data.links).filter((link: SocialNetworks) => link.enabled)

    return (
        <div className="space-y-6 text-white font-black">
            <p className="text-5xl text-center">{data.handle}</p>
            {data.image && <img src={data.image} alt={data.handle} className="max-w-[250px] mx-auto" />}

            <p className="text-lg text-center font-bold">{data.description}</p>

            <div className="mt-20 flex flex-col gap-6">
                {links.length ? 
                    links.map(link =>(
                        <a 
                        className=" bg-white px-5 py-2 flex items-center gap-5 rounded-lg"
                        href={link.url} target="_blank" rel="noopener noreferrer" key={link.name}
                        >
                            <img src={`/social/icon_${link.name}.svg`} alt="imagen red social" className="w-12"/>
                            <p className="text-black capitalize font-bold text-lg">Visita Mi: {link.name}</p>
                        </a>
                    ))
                : <p className="text-center text-gray-400">No hay enlaces disponibles</p>}
            </div>

        </div>
    )
}