// components/LanguageSwitcher.tsx
import { useRouter } from "next/router";
import { Button } from "@nextui-org/react";

const LanguageSwitcher = () => {
  const router = useRouter();
  const { locale, locales, pathname } = router;

  const changeLanguage = (newLocale: string) => {
    router.push(pathname, pathname, { locale: newLocale });
  };

  return (
    <div>
      {locales?.map((l) => (
        <Button
          key={l}
          size="sm"
          onClick={() => changeLanguage(l)}
          //
        >
          {l}
        </Button>
      ))}
    </div>
  );
};
