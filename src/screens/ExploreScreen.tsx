import React from 'react'
import { FlatList } from 'react-native'
import { mockPosts } from '../mock/Posts'
import { PostCard } from '../components/PostCard'

const ExploreScreen = () => {
    return (
        <FlatList
            data={mockPosts}
            renderItem={({ item }) => <PostCard post={item} />}
            keyExtractor={(item) => item.id}
            initialNumToRender={4}
            maxToRenderPerBatch={3}
            windowSize={5}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ padding: 12 }}
        />
    )
}

export default ExploreScreen