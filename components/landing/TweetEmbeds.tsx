'use client'

import { Box, Stack } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { FounderTweet, type FounderTweetData } from '@/components/landing/FounderTweet'
import 'react-tweet/theme.css'

const MotionBox = motion(Box)

/**
 * Narrative order (story arc):
 * 1. Problem / ambition — billionaires control the game; want in
 * 2. Belief — builders decide the future, not billionaires
 * 3. Vision — tech democratized fame & riches, not yet power
 */
const TWEETS: FounderTweetData[] = [
    {
        id: '2024186960454021466',
        createdAt: '2026-02-18T18:19:13.000Z',
        text: 'these billionaires are controlling the game of life\n\ni want in',
        selfReplyToId: '2024185103442710628',
    },
    {
        id: '1981345640308191638',
        createdAt: '2025-10-23T13:03:06.000Z',
        text: 'the future is decided by builders, not billionaires',
        parent: {
            url: 'https://x.com/WiseMadC/status/1981254580403917020',
            name: 'MadC',
            handle: '@WiseMadC',
            avatar: '/images/avatar-wisemadc.jpg',
            text: 'Thats utopia and you are truly naive if you think the elites will ever let that happen.',
        },
    },
    {
        id: '2086102002241540162',
        createdAt: '2026-08-08T14:47:29.000Z',
        text: "since the dawn of time, humans have craved fame, riches, and power\n\nif you see tech in a positive lens, it has democratized most of these things\n\ne.g:\nfame - social media\nriches - access to world-wide audience\npower - ? cancel culture?\n\nbut it hasn't quite democratized power, the last desire reserved for the rich\n\nwith @vote_map, that changes\n\ndemocratize everything",
        selfReplyToId: '2084791168651469115',
    },
]

interface TweetEmbedsProps {
    effectsEnabled?: boolean
}

export const TweetEmbeds = ({ effectsEnabled = true }: TweetEmbedsProps) => {
    return (
        <Stack
            as="section"
            aria-label="From the founder"
            w="full"
            maxW="720px"
            mx="auto"
            gap={{ base: 4, md: 5 }}
            px={0}
            textAlign="start"
        >
            {TWEETS.map((tweet, index) => (
                <MotionBox
                    key={tweet.id}
                    w="full"
                    initial={effectsEnabled ? { opacity: 0, y: 28, scale: 0.98 } : false}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={
                        effectsEnabled
                            ? {
                                  duration: 0.7,
                                  delay: 1.0 + index * 0.18,
                                  ease: [0.22, 1, 0.36, 1],
                              }
                            : { duration: 0 }
                    }
                    whileHover={
                        effectsEnabled
                            ? { y: -3, transition: { duration: 0.25 } }
                            : undefined
                    }
                    css={{
                        // Match VideoEmbed max width; override react-tweet's 550px cap
                        '& .react-tweet-theme': {
                            '--tweet-container-margin': '0',
                            margin: 0,
                            width: '100%',
                            maxWidth: '100%',
                            borderRadius: '1rem',
                            overflow: 'hidden',
                            transition: effectsEnabled
                                ? 'box-shadow 0.3s ease, border-color 0.3s ease'
                                : undefined,
                        },
                        '&:hover .react-tweet-theme': effectsEnabled
                            ? {
                                  boxShadow: '0 12px 40px -12px rgba(0, 0, 0, 0.18)',
                              }
                            : undefined,
                        '.dark &:hover .react-tweet-theme': effectsEnabled
                            ? {
                                  boxShadow: '0 12px 40px -12px rgba(0, 0, 0, 0.55)',
                              }
                            : undefined,
                    }}
                >
                    <FounderTweet data={tweet} />
                </MotionBox>
            ))}
        </Stack>
    )
}
