import React, { useState } from 'react'
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    TouchableOpacity,
    Image,
    StatusBar,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

interface Tag {
    label: string
    bg: string
    color: string
}

interface Article {
    id: string
    image: string
    tags: Tag[]
    title: string
    excerpt: string
    author: string
    authorAvatar: string
    date: string
    readTime: string
}

const ARTICLES: Article[] = [
    {
        id: '1',
        image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=800&q=80',
        tags: [
            { label: 'Covid', bg: '#E8F4FD', color: '#4DABF7' },
            { label: 'Vaccine', bg: '#FCE8F6', color: '#C752E8' },
        ],
        title: 'Vaccine hesitancy trends',
        excerpt: 'How do you build stroke risk tools that are both clinically powerful and user-friendly for everyday care?',
        author: 'Elijah Oyindamola',
        authorAvatar: 'https://i.pravatar.cc/150?img=12',
        date: '20 Jan 2022',
        readTime: '3mins',
    },
    {
        id: '2',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
        tags: [
            { label: 'Covid', bg: '#E8F4FD', color: '#4DABF7' },
            { label: 'Vaccine', bg: '#FCE8F6', color: '#C752E8' },
        ],
        title: 'Vaccine hesitancy trends',
        excerpt: 'How do you build stroke risk tools that are both clinically powerful and user-friendly for everyday care?',
        author: 'Elijah Oyindamola',
        authorAvatar: 'https://i.pravatar.cc/150?img=12',
        date: '20 Jan 2022',
        readTime: '3mins',
    },
    {
        id: '3',
        image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80',
        tags: [
            { label: 'Research', bg: '#E8FDF0', color: '#20C997' },
            { label: 'Clinical', bg: '#FFF3E8', color: '#FF7A00' },
        ],
        title: 'Clinical trial outcomes 2024',
        excerpt: 'New data reveals promising pathways for treatment of chronic inflammatory conditions in aging populations.',
        author: 'Sara Mitchell',
        authorAvatar: 'https://i.pravatar.cc/150?img=5',
        date: '14 Feb 2024',
        readTime: '5mins',
    },
]

const CATEGORIES: string[] = ['All', 'Covid', 'Vaccine', 'Research', 'Clinical']

interface ArticleCardProps {
    article: Article
}

function ArticleCard({ article }: ArticleCardProps) {
    return (
        <TouchableOpacity style={styles.card} activeOpacity={0.92}>
            <Image
                source={{ uri: article.image }}
                style={styles.cardImage}
                resizeMode="cover"
            />

            <View style={styles.cardBody}>
                <View style={styles.tagsRow}>
                    {article.tags.map((tag) => (
                        <View
                            key={tag.label}
                            style={[styles.tag, { backgroundColor: tag.bg }]}
                        >
                            <Text style={[styles.tagText, { color: tag.color }]}>
                                {tag.label}
                            </Text>
                        </View>
                    ))}
                </View>

                <Text style={styles.cardTitle}>{article.title}</Text>

                <Text style={styles.cardExcerpt} numberOfLines={2}>
                    {article.excerpt}
                </Text>

                <View style={styles.authorRow}>
                    <Image
                        source={{ uri: article.authorAvatar }}
                        style={styles.authorAvatar}
                    />
                    <View style={styles.authorInfo}>
                        <Text style={styles.authorName}>{article.author}</Text>
                        <View style={styles.metaRow}>
                            <Text style={styles.metaText}>{article.date}</Text>
                            <Text style={styles.metaDot}> • </Text>
                            <Text style={styles.metaText}>{article.readTime}</Text>
                        </View>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    )
}

export default function PublicationsScreen() {
    const [search, setSearch] = useState<string>('')
    const [activeCategory, setActiveCategory] = useState<string>('All')

    const filtered: Article[] = ARTICLES.filter((a) => {
        const matchesSearch: boolean =
            search === '' ||
            a.title.toLowerCase().includes(search.toLowerCase()) ||
            a.excerpt.toLowerCase().includes(search.toLowerCase())
        const matchesCategory: boolean =
            activeCategory === 'All' ||
            a.tags.some((t) => t.label === activeCategory)
        return matchesSearch && matchesCategory
    })

    return (
        <SafeAreaView style={styles.safeArea} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor="#F7F7FC" />

            <ScrollView
                style={styles.scroll}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <View style={styles.header}>
                    <View>
                        <Text style={styles.welcomeText}>Welcome back 👋</Text>
                        <Text style={styles.subText}>Start exploring publications</Text>
                    </View>
                    <View style={styles.userAvatarWrapper}>
                        <Image
                            source={{ uri: 'https://i.pravatar.cc/150?img=33' }}
                            style={styles.userAvatar}
                        />
                    </View>
                </View>

                <View style={styles.searchBar}>
                    <Text style={styles.searchIcon}>🔍</Text>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search publications"
                        placeholderTextColor="#B0B0C8"
                        value={search}
                        onChangeText={setSearch}
                        returnKeyType="search"
                    />
                </View>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.categoriesScroll}
                    contentContainerStyle={styles.categoriesContent}
                >
                    {CATEGORIES.map((cat) => (
                        <TouchableOpacity
                            key={cat}
                            style={[
                                styles.chip,
                                activeCategory === cat && styles.chipActive,
                            ]}
                            onPress={() => setActiveCategory(cat)}
                            activeOpacity={0.75}
                        >
                            <Text
                                style={[
                                    styles.chipText,
                                    activeCategory === cat && styles.chipTextActive,
                                ]}
                            >
                                {cat}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                <Text style={styles.sectionTitle}>Latest publications</Text>

                {filtered.length === 0 ? (
                    <Text style={styles.emptyState}>No publications found.</Text>
                ) : (
                    filtered.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))
                )}

                <View style={{ height: 24 }} />
            </ScrollView>
        </SafeAreaView>
    )
}

const CARD_RADIUS: number = 18

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F7F7FC',
    },
    scroll: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 8,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    welcomeText: {
        fontSize: 26,
        fontWeight: '800',
        color: '#1A1A2E',
        letterSpacing: -0.5,
        lineHeight: 32,
    },
    subText: {
        fontSize: 14,
        color: '#8A8A9E',
        marginTop: 4,
        fontWeight: '400',
    },
    userAvatarWrapper: {
        width: 44,
        height: 44,
        borderRadius: 22,
        overflow: 'hidden',
        borderWidth: 2,
        borderColor: '#EDEDF5',
    },
    userAvatar: {
        width: '100%',
        height: '100%',
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        paddingHorizontal: 14,
        paddingVertical: 12,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#EDEDF5',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    searchIcon: {
        fontSize: 16,
        marginRight: 8,
        opacity: 0.5,
    },
    searchInput: {
        flex: 1,
        fontSize: 15,
        color: '#1A1A2E',
        padding: 0,
        fontWeight: '400',
    },
    categoriesScroll: {
        flexGrow: 0,
        marginBottom: 20,
    },
    categoriesContent: {
        gap: 8,
        paddingRight: 4,
    },
    chip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        borderWidth: 1.5,
        borderColor: '#EDEDF5',
    },
    chipActive: {
        backgroundColor: '#6C63FF',
        borderColor: '#6C63FF',
    },
    chipText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#8A8A9E',
    },
    chipTextActive: {
        color: '#FFFFFF',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '800',
        color: '#1A1A2E',
        letterSpacing: -0.4,
        marginBottom: 14,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: CARD_RADIUS,
        overflow: 'hidden',
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#EDEDF5',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.07,
        shadowRadius: 8,
        elevation: 3,
    },
    cardImage: {
        width: '100%',
        height: 190,
        backgroundColor: '#E8E8F0',
    },
    cardBody: {
        padding: 16,
    },
    tagsRow: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 10,
    },
    tag: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 20,
    },
    tagText: {
        fontSize: 12,
        fontWeight: '600',
    },
    cardTitle: {
        fontSize: 17,
        fontWeight: '800',
        color: '#1A1A2E',
        letterSpacing: -0.3,
        lineHeight: 23,
        marginBottom: 6,
    },
    cardExcerpt: {
        fontSize: 13.5,
        color: '#6A6A8A',
        lineHeight: 20,
        fontWeight: '400',
        marginBottom: 14,
    },
    authorRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    authorAvatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#E8E8F0',
        borderWidth: 1.5,
        borderColor: '#EDEDF5',
    },
    authorInfo: {
        flex: 1,
        gap: 2,
    },
    authorName: {
        fontSize: 13,
        fontWeight: '700',
        color: '#1A1A2E',
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    metaText: {
        fontSize: 12,
        color: '#8A8A9E',
        fontWeight: '400',
    },
    metaDot: {
        fontSize: 12,
        color: '#8A8A9E',
    },
    emptyState: {
        textAlign: 'center',
        color: '#8A8A9E',
        fontSize: 14,
        paddingVertical: 40,
    },
    bottomNav: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingTop: 10,
        paddingBottom: 24,
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#EDEDF5',
    },
    navItem: {
        alignItems: 'center',
        gap: 3,
        minWidth: 64,
        position: 'relative',
    },
    navIcon: {
        fontSize: 22,
        lineHeight: 26,
    },
    navLabel: {
        fontSize: 11,
    },
    navActiveBar: {
        position: 'absolute',
        bottom: -10,
        width: 24,
        height: 3,
        backgroundColor: '#6C63FF',
        borderRadius: 2,
    },
})