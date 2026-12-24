import image01 from './image-01';
import image02 from './image-02';
import image03 from './image-03';
import image04 from './image-04';
import image05 from './image-05';
import image06 from './image-06';
import image07 from './image-07';
import image08 from './image-08';
import image09 from './image-09';
import image10 from './image-10';
import image11 from './image-11';
import image12 from './image-12';
import image13 from './image-13';
import image14 from './image-14';
import image15 from './image-15';
import image16 from './image-16';

export const images = {
  image01,
  image02,
  image03,
  image04,
  image05,
  image06,
  image07,
  image08,
  image09,
  image10,
  image11,
  image12,
  image13,
  image14,
  image15,
  image16,
} as const;

export type ImageKey = keyof typeof images;
