import Announcement from '@/components/homepage/Announcement';
import BrandNotes from '@/components/homepage/BrandNotes';
import PopularCategories from '@/components/homepage/PopularCategories';
import TrendingSliderParent from '@/components/homepage/TrendingSlider/TrendingSilderParent';
import { getSessionServer } from '@/lib/sessions/session-server';
import React from 'react';

const HomePage = async () => {

  // const user = await getSessionServer()
  // console.log(user)

  return (
    <section>
      <Announcement />

      <TrendingSliderParent />
      <PopularCategories />

      <BrandNotes />
    </section>
  );
};

export default HomePage;