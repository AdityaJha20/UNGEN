import prism from '../assets/folders/prism.webp'
import camera from '../assets/folders/camera.webp'
import tv from '../assets/folders/tv.webp'
import face from '../assets/folders/face.webp'
import king from '../assets/folders/king.webp'
import hands from '../assets/folders/hands.webp'
import phone from '../assets/folders/phone.webp'
import vinyl from '../assets/folders/vinyl.webp'
import eye from '../assets/folders/eye.webp'
import starburst from '../assets/folders/starburst.webp'
import mic from '../assets/folders/mic.webp'
import megaphone from '../assets/folders/megaphone.webp'
import type { AppId } from './apps'

export type Folder = {
  id: string
  name: string
  art: string
  app: AppId
  focus?: string
  /** Position on the 16:9 desktop stage, in percent. */
  left: number
  top: number
  z: number
  tagline: string
}

// Desktop wallpaper: solid black, as in the selected Stitch screen.
export const WALLPAPER = '#000000'

export const FOLDERS: Folder[] = [
  { id: 'prism', name: 'Intelligence', art: prism, app: 'intelligence', focus: 'RI', left: 14.7, top: 7.3, z: 12, tagline: "THINK BEYOND THE OBVIOUS" },
  { id: 'camera', name: 'Production', art: camera, app: 'work', focus: 'production', left: 25.9, top: 33.4, z: 15, tagline: "WE MAKE IDEAS VISIBLE" },
  { id: 'tv', name: 'Work', art: tv, app: 'work', left: 50.9, top: 29.6, z: 14, tagline: "SEE WHAT WE CREATE" },
  { id: 'face', name: 'About Us', art: face, app: 'about', left: 72.7, top: 7.8, z: 16, tagline: "MEET THE THINKING BEHIND UNGEN" },
  { id: 'king', name: 'Strategy', art: king, app: 'services', focus: 'strategy', left: 5, top: 43.8, z: 13, tagline: "THINK STRATEGICALLY. MOVE DIFFERENTLY." },
  { id: 'hands', name: 'Community', art: hands, app: 'community', left: 17.8, top: 65.9, z: 14, tagline: "CREATIVITY CONNECTS US" },
  { id: 'phone', name: 'Contact', art: phone, app: 'contact', left: 45.3, top: 64.9, z: 15, tagline: "LET'S TALK ABOUT YOUR NEXT IDEA" },
  { id: 'vinyl', name: 'UNGEN Originals', art: vinyl, app: 'gallery', focus: 'Originals', left: 76.6, top: 60.3, z: 13, tagline: "EXPLORE THE ORIGINALS" },
  { id: 'eye', name: 'Eye', art: eye, app: 'intelligence', focus: 'RI', left: 3.6, top: 9.9, z: 14, tagline: "LOOK BEYOND THE SURFACE" },
  { id: 'starburst', name: 'Creative', art: starburst, app: 'manifesto', left: 35.6, top: 7.9, z: 11, tagline: "UNGENERATE THE EXPECTED" },
  { id: 'mic', name: 'Media', art: mic, app: 'media', focus: 'audio', left: 69, top: 41, z: 17, tagline: "GIVE IDEAS A VOICE" },
  { id: 'megaphone', name: 'Marketing', art: megaphone, app: 'services', focus: 'campaigns', left: 85.8, top: 39.2, z: 15, tagline: "MAKE SOME NOISE" },
]
