'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'
import { User, MapPin } from 'lucide-react'

interface DraggableNameTagProps {
  name: string
  subtitle: string
  imageUrl: string
}

export default function DraggableNameTag({ name, subtitle, imageUrl }: DraggableNameTagProps) {
  // Initial/origin position for snap-back
  const initialPosition = useRef({ x: 50, y: 50 })
  const [position, setPosition] = useState(initialPosition.current)
  const [isDragging, setIsDragging] = useState(false)
  const [isReturning, setIsReturning] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [bounce, setBounce] = useState(false)
  const nameTagRef = useRef<HTMLDivElement>(null)

  // Bounce effect when dragging starts/stops
  useEffect(() => {
    if (isDragging) {
      setBounce(true)
      const timer = setTimeout(() => setBounce(false), 200)
      return () => clearTimeout(timer)
    }
  }, [isDragging])

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragStart({
      x: e.clientX - position.x,
      y: e.clientY - position.y
    })
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return
    
    const newX = e.clientX - dragStart.x
    const newY = e.clientY - dragStart.y
    
    // Batasi posisi agar tidak keluar dari viewport
    const maxX = window.innerWidth - 280
    const maxY = window.innerHeight - 200
    
    setPosition({
      x: Math.max(10, Math.min(newX, maxX)),
      y: Math.max(10, Math.min(newY, maxY))
    })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
    // Snap back to origin with a smooth springy transition
    setIsReturning(true)
    setPosition(initialPosition.current)
    setBounce(true)
    setTimeout(() => setBounce(false), 300)
    setTimeout(() => setIsReturning(false), 650)
  }

  // Generate random shake for string effect
  const stringShake = isDragging ? Math.sin(Date.now() / 100) * 2 : 0

  return (
    <div
      className="fixed inset-0 pointer-events-none z-50"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div
        ref={nameTagRef}
        className="absolute pointer-events-auto"
        style={{
          left: position.x,
          top: position.y,
          cursor: isDragging ? 'grabbing' : 'grab',
          transform: `translateZ(0) scale(${bounce ? 1.05 : 1}) rotate(${isDragging ? stringShake + 2 : 0}deg)`,
          transition: isDragging
            ? 'none'
            : `left 0.6s cubic-bezier(0.22, 1, 0.36, 1), top 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform ${isReturning ? '0.6s cubic-bezier(0.22, 1, 0.36, 1)' : '0.3s ease-out'}`
        }}
        onMouseDown={handleMouseDown}
      >
        {/* Tali Name Tag dengan efek goyang */}
        <div 
          className="absolute -top-16 left-1/2 transform -translate-x-1/2"
          style={{
            transform: `translateX(-50%) skewX(${stringShake}deg)`
          }}
        >
          {/* Ring/Hole */}
          <div className="w-4 h-4 rounded-full border border-white/30 bg-white/20 backdrop-blur-sm mx-auto mb-1 shadow-[inset_0_1px_2px_rgba(255,255,255,0.4)]">
            <div className="w-2 h-2 bg-white/60 rounded-full mx-auto mt-0.5"></div>
          </div>
          
          {/* String/Wire dengan efek stretch */}
          <div 
            className="w-0.5 bg-gradient-to-b from-white/60 to-white/20 mx-auto shadow-sm"
            style={{
              height: isDragging ? `${48 + Math.abs(stringShake) * 4}px` : '48px',
              transform: `skewX(${stringShake * 2}deg)`,
              transition: isDragging ? 'none' : 'all 0.3s ease-out'
            }}
          />
        </div>

        {/* Name Tag Card - Square Design (Glass theme) */}
        <div
          className={`rounded-xl p-4 w-64 relative overflow-hidden border backdrop-blur-xl ${
            isDragging ? 'shadow-[0_25px_50px_-12px_rgba(0,0,0,0.45)]' : 'shadow-[0_10px_25px_-5px_rgba(0,0,0,0.25)] hover:shadow-[0_20px_45px_-10px_rgba(0,0,0,0.35)]'
          } bg-white/10 border-white/20`}
          style={{
            boxShadow: isDragging 
              ? '0 25px 50px -12px rgba(0, 0, 0, 0.45)'
              : '0 10px 25px -5px rgba(0, 0, 0, 0.25)',
            transform: `rotateX(${isDragging ? stringShake * 0.5 : 0}deg) rotateY(${isDragging ? stringShake * 0.3 : 0}deg)`
          }}
        >
          {/* Glass highlight */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-8 -left-10 h-24 w-48 rotate-12 bg-white/15 blur-xl" />
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5" />
          </div>
          {/* Header */}
          <div className="text-center mb-3 pb-2 border-b border-white/20">
            <h3 className="text-xs font-semibold text-white/80 uppercase tracking-wider">
              HELLO MY NAME IS
            </h3>
          </div>

          {/* Profile Section */}
          <div className="flex items-center space-x-3 mb-3">
            <div className="relative">
              <Image
                src={imageUrl}
                alt={name}
                width={48}
                height={48}
                className="rounded-lg border border-white/30 shadow-md object-cover"
              />
              <div className={`absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white shadow-sm ${
                isDragging ? 'animate-pulse' : ''
              }`}></div>
            </div>
            
            <div className="flex-1">
              <h2 className="text-xl font-bold text-white leading-tight">
                {name}
              </h2>
              <p className="text-sm text-white/80 flex items-center gap-1">
                <User size={12} />
                {subtitle}
              </p>
            </div>
          </div>

          {/* Info Section */}
          <div className={`rounded-md p-2 text-center transition-colors duration-200 ${
            isDragging ? 'bg-white/20' : 'bg-white/10'
          }`}>
            <p className="text-xs text-white flex items-center justify-center gap-1">
              <MapPin size={12} />
              {isDragging ? 'Dragging...' : 'Drag me around!'}
            </p>
          </div>

          {/* Decorative corners */}
          <div className="absolute top-2 left-2 w-2 h-2 border-l-2 border-t-2 border-white/30 rounded-tl-sm"></div>
          <div className="absolute top-2 right-2 w-2 h-2 border-r-2 border-t-2 border-white/30 rounded-tr-sm"></div>
          <div className="absolute bottom-2 left-2 w-2 h-2 border-l-2 border-b-2 border-white/30 rounded-bl-sm"></div>
          <div className="absolute bottom-2 right-2 w-2 h-2 border-r-2 border-b-2 border-white/30 rounded-br-sm"></div>
          
          {/* Mental-mental effect overlay */}
          {isDragging && (
            <div 
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              style={{
                transform: `translateX(${stringShake * 10}px)`,
                opacity: Math.abs(stringShake) / 10
              }}
            />
          )}
        </div>
      </div>
    </div>
  )
}
