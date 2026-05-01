import { SpinnerCustom } from '@/components/loading/loading'
import React from 'react'

export default function Loading() {
    return (
        <div className='flex justify-center items-center p-20'>
            <SpinnerCustom/>
        </div>
    )
}
