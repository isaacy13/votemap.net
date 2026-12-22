'use client'

import { Box, Image } from '@chakra-ui/react'
import {
    TweetBody,
    TweetContainer,
    TweetHeader,
    TweetInfo,
    TweetReplies,
    enrichTweet,
    useMounted,
} from 'react-tweet'
import type { Tweet } from 'react-tweet/api'

export const REPLY_TWEET_ID = '1981345640308191638'

/** Baked in because X's syndication API returns "Forbidden" for this reply and its parent. */
const REPLY = enrichTweet({
    __typename: 'Tweet',
    id_str: REPLY_TWEET_ID,
    lang: 'en',
    created_at: '2025-10-23T13:03:06.000Z',
    text: 'the future is decided by builders, not billionaires',
    display_text_range: [0, 51],
    user: {
        id_str: '1590000367131033602',
        name: 'isaac',
        screen_name: 'isaac_yeang',
        profile_image_url_https: '/images/avatar-isaac.jpg',
        profile_image_shape: 'Circle',
        verified: false,
        is_blue_verified: false,
    },
    favorite_count: 0,
    conversation_count: 0,
    news_action_type: 'conversation',
    edit_control: {
        edit_tweet_ids: [REPLY_TWEET_ID],
        editable_until_msecs: '0',
        edits_remaining: '0',
        is_edit_eligible: false,
    },
    isEdited: false,
    isStaleEdit: false,
} satisfies Tweet)

const PARENT = {
    url: 'https://x.com/WiseMadC/status/1981254580403917020',
    name: 'MadC',
    handle: '@WiseMadC',
    avatar: '/images/avatar-wisemadc.jpg',
    text: 'Thats utopia and you are truly naive if you think the elites will ever let that happen.',
}

/** Founder reply at full size, with the tweet it answers as muted context above. */
export function ReplyTweet() {
    // Dates render in the visitor's timezone, so wait for the client to avoid a hydration mismatch
    const mounted = useMounted()

    return (
        <TweetContainer>
            <Box
                asChild
                display="flex"
                gap={2}
                color="var(--tweet-font-color-secondary)"
                fontSize="0.9375rem"
                lineHeight="1.25rem"
            >
                <a href={PARENT.url} target="_blank" rel="noopener noreferrer">
                    {/* Same 48px column as the reply's avatar, so the thread line joins the two */}
                    <Box display="flex" flexDirection="column" alignItems="center" w="48px" flexShrink={0}>
                        <Image src={PARENT.avatar} alt="" boxSize="28px" rounded="full" />
                        <Box flex={1} w="2px" my="4px !important" bg="var(--tweet-font-color-secondary)" opacity={0.4} />
                    </Box>
                    <Box pb="1rem !important">
                        <b>{PARENT.name}</b> {PARENT.handle}
                        <p>{PARENT.text}</p>
                    </Box>
                </a>
            </Box>
            <TweetHeader tweet={REPLY} />
            <TweetBody tweet={REPLY} />
            {mounted && <TweetInfo tweet={REPLY} />}
            <TweetReplies tweet={REPLY} />
        </TweetContainer>
    )
}
