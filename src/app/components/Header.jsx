"use client"

import { LoadingContext } from '../utils/contexts/LoadingContext'
import LangToggle from './sub/LangToggle'
import { Link } from '../../i18n/navigation';
import { useContext } from 'react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'


export default function Header() {
  const t = useTranslations()
    const {isLoading} = useContext(LoadingContext)
    return (
        <div className={isLoading? 'absolute top-[-10px] pointer-events-none transition-all opacity-0' : 'opacity-100 pointer-events-auto bg-transparent text-white p-2.5 text-center z-50 w-full absolute top-0 right-0 rounded-2xl'}>
      <nav>
        <ul className='flex items-center ml-4 mr-4'>
          <li className='pb-2 border-b-2 border-solid border-white'><Link href="/"><Image width={30} height={40} src="/logoWhite.png" alt="logo" /></Link></li>
        </ul>
      </nav>
          <LangToggle/>  
    </div>
    )
}
