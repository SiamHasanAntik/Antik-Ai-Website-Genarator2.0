import { Metadata } from "next";

export const SITE_CONFIG: Metadata = {
    title: {
        // write a default title for antik a ai powered website builder suggest something unique and catchy don't use the same words of ai powered website builder give a unique name
        default: "antik - AI Powered Website Builder",
        template: `%s | antik`
    },
    description: "antik is an AI powered website builder that helps you create a website in minutes. No coding skills required. Get started for free!",
    icons: {
        icon: [
            {
                url: "/icons/favicon.ico",
                href: "/icons/favicon.ico",
            }
        ]
    },
    openGraph: {
        title: "antik - AI Powered Website Builder",
        description: "antik is an AI powered website builder that helps you create a website in minutes. No coding skills required. Get started for free!",
        images: [
            {
                url: "/assets/og-image.png",
            }
        ]
    },
    twitter: {
        card: "summary_large_image",
        creator: "@shreyassihasane",
        title: "antik - AI Powered Website Builder",
        description: "antik is an AI powered website builder that helps you create a website in minutes. No coding skills required. Get started for free!",
        images: [
            {
                url: "/assets/og-image.png",
            }
        ]
    },
    metadataBase: new URL("https://antik-app.vercel.app"),
};
