import React from 'react'
import MainBanner from '../home/MainBanner'
import Usuarios from '../home/Usuarios'
import Famosos from '../home/Famosos'
import Dueño from '../home/Dueño'
import Inversores from '../home/Inversores'

export default function Inicio() {
  return (
    <>
            <MainBanner />
            <Usuarios />
            <Famosos />
            <Dueño />
            <Inversores />
        </>
  )
}
