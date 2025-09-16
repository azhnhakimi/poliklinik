const ArticleCard = () => {
  return (
    <div className="bg-white rounded-xl w-md flex-shrink-0 overflow-hidden shadow-[0_8px_8px_rgba(0,0,0,0.3)] pb-8 flex flex-col justify-start">
      <img
        src="/statistic-bg.png"
        alt="article-img"
        className="w-full h-60 object-cover rounded-xl"
      />
      <div className="px-5 space-y-5 mt-6 mb-12">
        <p className="text-black font-semibold text-sm">August 18, 2023</p>
        <p className="text-black font-bold text-2xl">
          Occupational Health Care of Employees of various industries
        </p>
        <p className="line-clamp-3 text-black">
          Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean
          commodo ligula eget dolor. Aenean massa. Cum sociis natoque penatibus
          et magnis dis parturient montes, nascetur ridiculus mus. Donec quam
          felis, ultricies nec, pellentesque eu, pretium quis, sem. Nulla
          consequat massa quis enim. Donec pede justo, fringilla vel, aliquet
          nec, vulputate eget, arcu. In enim justo, rhoncus ut, imperdiet a,
          venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium.
          Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi. Aenean
          vulputate eleifend tellus. Aenean leo ligula, porttitor eu, consequat
          vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra
          quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius
          laoreet. Quisque rutrum. Aenean imperdiet. Etiam ultricies nisi vel
          augue. Curabitur ullamcorper ultricies nisi. Nam eget dui. Etiam
          rhoncus. Maecenas tempus, tellus eget condimentum rhoncus, sem quam
          semper libero, sit amet adipiscing sem neque sed ipsum. Nam quam nunc,
          blandit vel, luctus pulvinar, hendrerit id, lorem. Maecenas nec odio
          et ante tincidunt tempus. Donec vitae sapien ut libero venenatis
          faucibus. Nullam quis ante. Etiam sit amet orci eget eros faucibus
          tincidunt. Duis leo. Sed fringilla mauris sit amet nibh. Donec sodales
          sagittis magna. Sed consequat, leo eget bibendum sodales, augue velit
          cursus nunc,
        </p>
      </div>
      <a
        href="/"
        className="px-5 text-[var(--primary-color)] font-semibold flex justify-start items-center gap-3"
      >
        Read More
        <img src="/read-more-icon.svg" alt="read-more-icon" />
      </a>
    </div>
  );
};

export default ArticleCard;
