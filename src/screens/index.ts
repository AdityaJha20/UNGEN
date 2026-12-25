import type { ComponentType } from 'react'
import type { AppId } from '../config/apps'
import { About } from './About'
import { BriefBoard } from './BriefBoard'
import { Briefs } from './Briefs'
import { Community } from './Community'
import { Contact } from './Contact'
import { Creators } from './Creators'
import { Faqs } from './Faqs'
import { Finder } from './Finder'
import { Gallery } from './Gallery'
import { GalleryArchive } from './GalleryArchive'
import { HowItWorks } from './HowItWorks'
import { Intelligence } from './Intelligence'
import { Login } from './Login'
import { Manifesto } from './Manifesto'
import { Media } from './Media'
import { Plans } from './Plans'
import { Services } from './Services'
import { Standard } from './Standard'
import { UngenAI } from './UngenAI'
import { Ungeneration } from './Ungeneration'
import { Work } from './Work'

/** `focus` is the section a folder points at, for example "strategy" inside Services. */
export const SCREENS: Record<AppId, ComponentType<{ focus?: string }>> = {
  finder: Finder,
  about: About,
  work: Work,
  services: Services,
  gallery: Gallery,
  creators: Creators,
  'ungen-ai': UngenAI,
  intelligence: Intelligence,
  media: Media,
  community: Community,
  ungeneration: Ungeneration,
  briefs: Briefs,
  'how-it-works': HowItWorks,
  plans: Plans,
  contact: Contact,
  standard: Standard,
  faqs: Faqs,
  login: Login,
  manifesto: Manifesto,
  'gallery-archive': GalleryArchive,
  'brief-board': BriefBoard,
}
