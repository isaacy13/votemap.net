'use client'

import { Box, Image } from '@chakra-ui/react'
import {
    TweetBody,
    TweetContainer,
    TweetHeader,
    TweetInReplyTo,
    TweetInfo,
    TweetReplies,
    enrichTweet,
    useMounted,
} from 'react-tweet'

interface ParentTweet {
    url: string
    name: string
    handle: string
    avatar: string
    text: string
}

export interface FounderTweetData {
    id: string
    createdAt: string
    text: string
    /** Tweet this one answers, shown as muted context */
    parent?: ParentTweet
    /** Id of the founder's own tweet this one continues, linked as "Replying to" */
    selfReplyToId?: string
}

/** Build mention entities so @handles are linked. */
function mentionEntitiesFromText(text: string) {
    return Array.from(text.matchAll(/@(\w+)/g), ({ 0: handle, 1: screenName, index }) => ({
        id_str: '0',
        name: screenName,
        screen_name: screenName,
        indices: [index, index + handle.length] as [number, number],
    }))
}

/** Fill in the react-tweet fields that are the same for every founder tweet. */
function toEnrichedTweet({ id, createdAt, text, selfReplyToId }: FounderTweetData) {
    return enrichTweet({
        __typename: 'Tweet',
        id_str: id,
        lang: 'en',
        created_at: createdAt,
        text,
        display_text_range: [0, Array.from(text).length],
        entities: {
            hashtags: [],
            urls: [],
            symbols: [],
            user_mentions: mentionEntitiesFromText(text),
        },
        user: {
            id_str: '1590000367131033602',
            name: 'isaac',
            screen_name: 'isaac_yeang',
            profile_image_url_https: '/images/avatar-isaac.jpg',
            profile_image_shape: 'Circle',
            verified: false,
            is_blue_verified: false,
        },
        in_reply_to_screen_name: selfReplyToId && 'isaac_yeang',
        in_reply_to_status_id_str: selfReplyToId,
        favorite_count: 0,
        conversation_count: 0,
        news_action_type: 'conversation',
        edit_control: {
            edit_tweet_ids: [id],
            editable_until_msecs: '0',
            edits_remaining: '0',
            is_edit_eligible: false,
        },
        isEdited: false,
        isStaleEdit: false,
    })
}

/** The tweet being answered, joined to the founder's avatar below by a thread line. */
function ParentContext({ url, name, handle, avatar, text }: ParentTweet) {
    return (
        <Box
            asChild
            display="flex"
            gap={2}
            color="var(--tweet-font-color-secondary)"
            fontSize="0.9375rem"
            lineHeight="1.25rem"
        >
            <a href={url} target="_blank" rel="noopener noreferrer">
                {/* Same 48px column as the founder's avatar, so the thread line joins the two */}
                <Box display="flex" flexDirection="column" alignItems="center" w="48px" flexShrink={0}>
                    <Image src={avatar} alt="" boxSize="28px" rounded="full" />
                    <Box flex={1} w="2px" my="4px !important" bg="var(--tweet-font-color-secondary)" opacity={0.4} />
                </Box>
                <Box pb="1rem !important">
                    <b>{name}</b> {handle}
                    <p>{text}</p>
                </Box>
            </a>
        </Box>
    )
}

/**
 * Tweet card from baked-in content, so it never depends on a third-party API at page load.
 * Like and reply counts are left out because they would go stale.
 */
export function FounderTweet({ data }: { data: FounderTweetData }) {
    // Dates render in the visitor's timezone, so wait for the client to avoid a hydration mismatch
    const mounted = useMounted()
    const tweet = toEnrichedTweet(data)

    return (
        <TweetContainer>
            {data.parent && <ParentContext {...data.parent} />}
            <TweetHeader tweet={tweet} />
            {data.selfReplyToId && <TweetInReplyTo tweet={tweet} />}
            <TweetBody tweet={tweet} />
            {mounted && <TweetInfo tweet={tweet} />}
            <TweetReplies tweet={tweet} />
        </TweetContainer>
    )
}
