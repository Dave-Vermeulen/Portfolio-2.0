import { AiFillGithub, AiFillInstagram, AiOutlineTwitter } from 'react-icons/ai';
import { FaIdCard, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import { SiOrcid } from 'react-icons/si';

/** Icon per `PROFILES[].key` (src/data/identity.js). */
export const PROFILE_ICONS = {
  github: AiFillGithub,
  linkedin: FaLinkedinIn,
  card: FaIdCard,
  x: AiOutlineTwitter,
  instagram: AiFillInstagram,
  orcid: SiOrcid,
  whatsapp: FaWhatsapp,
};
