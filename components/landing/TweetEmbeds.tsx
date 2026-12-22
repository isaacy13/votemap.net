'use client'

import { Box, Stack } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { ExpandedTweet } from '@/components/landing/ExpandedTweet'
import { REPLY_TWEET_ID, ReplyTweet } from '@/components/landing/ReplyTweet'
import 'react-tweet/theme.css'

const MotionBox = motion(Box)

/**
 * Narrative order (chronological story arc):
 * 1. Belief — builders decide the future, not billionaires
 * 2. Problem / ambition — billionaires control the game; want in
 * 3. Vision — tech democratized fame & riches, not yet power
 */
const TWEET_IDS = [
    REPLY_TWEET_ID,
    '2024186960454021466',
    '2086102002241540162',
] as const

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
            {TWEET_IDS.map((id, index) => (
                <MotionBox
                    key={id}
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
                    {id === REPLY_TWEET_ID ? <ReplyTweet /> : <ExpandedTweet id={id} />}
                </MotionBox>
            ))}
        </Stack>
    )
}
