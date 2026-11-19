import React, { useState } from 'react';
import { View, Text, Pressable, ScrollView, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useApp } from '../context/AppContext';
import { listingSpecChips } from '../lib/listingSpecs';
import { MatchmakerModal } from '../components/MatchmakerModal';
import { Icon } from '../components/Icon';
import { typography } from '../theme';

const PRIMARY = '#0B4D3A';
const ACCENT = '#F59A2B';
const BG = '#F5F5FA';
const MINT = '#A7F3D0';

export const HomeScreen: React.FC = () => {
  const {
    listings,
    openListingDetails,
    formatPrice,
    favorites,
    toggleFavorite,
    setActiveTab,
    setCurrentScreen,
    language,
    t,
  } = useApp();

  const [isMatchmakerOpen, setIsMatchmakerOpen] = useState(false);

  const nearYouListings = listings.slice(0, 10);

  return (
    <View style={styles.root}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Broker Matchmaker banner */}
        <View style={styles.matchSection}>
          <LinearGradient
            colors={['#0B4D3A', '#0a5f46', '#083d2f']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.matchBanner}
          >
            <View style={styles.matchTextCol}>
              <View style={styles.matchTagRow}>
                <Icon name="diamond" size={14} color="#F5D58A" />
                <Text style={styles.matchTag}>BROKER MATCHMAKER</Text>
              </View>
              <Text style={styles.matchTitle}>{t('findBroker', 'Find a Dilaal')}</Text>
              <Text style={styles.matchSub} numberOfLines={1}>
                {t('findBrokerSub', 'Answer a few questions to get matched wit...')}
              </Text>
            </View>
            <Pressable
              onPress={() => setIsMatchmakerOpen(true)}
              style={styles.matchBtn}
              accessibilityRole="button"
            >
              <Text style={styles.matchBtnText}>{t('findNow', 'Find Now')} →</Text>
            </Pressable>
          </LinearGradient>
        </View>

        {/* Near You */}
        <View style={styles.nearSection}>
          <View style={styles.nearHeader}>
            <View style={styles.nearHeaderLeft}>
              <View style={styles.accentBar} />
              <View>
                <Text style={styles.nearTitle}>{t('nearYou', 'Near You')}</Text>
                <Text style={styles.nearSubtitle}>
                  {t('nearYouSubLive', 'Latest listings added to the marketplace')}
                </Text>
              </View>
            </View>
            <Pressable
              onPress={() => {
                setActiveTab('search');
                setCurrentScreen('search');
              }}
              style={styles.distanceChip}
              accessibilityRole="button"
            >
              <Icon name="tune" size={14} color={PRIMARY} />
              <Text style={styles.distanceText}>{t('distance', 'Distance')}</Text>
            </Pressable>
          </View>

          <View style={styles.nearList}>
            {nearYouListings.length > 0 ? (
              nearYouListings.map((item) => {
                const specs = listingSpecChips(item, t, 'compact');
                const mileageChip =
                  specs.find((c) => c.icon === 'speed') ||
                  (item.area ? { icon: 'speed', label: item.area } : { icon: 'speed', label: '0' });

                return (
                  <Pressable
                    key={item.id}
                    onPress={() => openListingDetails(item.id)}
                    style={styles.card}
                  >
                    <View style={styles.cardImageWrap}>
                      {item.image ? (
                        <Image source={{ uri: item.image }} style={styles.cardImage} resizeMode="cover" />
                      ) : (
                        <View style={styles.imageFallback}>
                          <Icon name="home_work" size={40} color="#9CA3AF" />
                        </View>
                      )}
                      <Pressable
                        onPress={() => toggleFavorite(item.id)}
                        style={styles.favBtn}
                        hitSlop={6}
                      >
                        <Icon
                          name="favorite"
                          size={18}
                          color={favorites[item.id] ? '#EF4444' : '#6B7280'}
                        />
                      </Pressable>
                    </View>

                    <View style={styles.cardBody}>
                      <View style={styles.titlePriceRow}>
                        <Text style={styles.cardTitle} numberOfLines={1}>
                          {language === 'so' && item.titleSo ? item.titleSo : item.title}
                        </Text>
                        <View style={styles.priceCol}>
                          <Text style={styles.price}>{formatPrice(item.price)}</Text>
                          <Text style={styles.priceType}>
                            {item.priceType === 'rent' ? t('month', '/month') : t('fixed', 'Fixed')}
                          </Text>
                        </View>
                      </View>

                      <View style={styles.locationRow}>
                        <Icon name="location_on" size={16} color={ACCENT} />
                        <Text style={styles.locationText} numberOfLines={1}>
                          {item.location}
                        </Text>
                      </View>

                      <View style={styles.specPill}>
                        <Icon name={mileageChip.icon} size={14} color="#6B7280" />
                        <Text style={styles.specPillText}>{mileageChip.label}</Text>
                      </View>

                      <View style={styles.divider} />

                      <View style={styles.cardFooter}>
                        <View />
                        <Pressable
                          onPress={() => openListingDetails(item.id)}
                          style={styles.viewBtn}
                        >
                          <Text style={styles.viewBtnText}>{t('view', 'View')}</Text>
                        </Pressable>
                      </View>
                    </View>
                  </Pressable>
                );
              })
            ) : (
              <View style={styles.emptyCard}>
                <Icon name="location_searching" size={28} color="#9CA3AF" />
                <Text style={styles.emptyTitle}>{t('noNearbyListings', 'No Nearby Listings Registered')}</Text>
                <Text style={styles.emptyDesc}>
                  {t('noNearbySub', 'New properties submitted with GPS boundary coordinates will automatically appear here once approved.')}
                </Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>

      {isMatchmakerOpen && <MatchmakerModal onClose={() => setIsMatchmakerOpen(false)} />}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BG,
  },
  content: {
    paddingBottom: 120,
  },
  matchSection: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  matchBanner: {
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  matchTextCol: {
    flex: 1,
    gap: 4,
  },
  matchTagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  matchTag: {
    fontSize: 10,
    fontFamily: typography.semibold,
    letterSpacing: 1.2,
    color: 'rgba(255,255,255,0.85)',
    textTransform: 'uppercase',
  },
  matchTitle: {
    fontSize: 20,
    fontFamily: typography.bold,
    color: '#FFFFFF',
    marginTop: 2,
  },
  matchSub: {
    fontSize: 12,
    fontFamily: typography.sans,
    color: '#B7E4D4',
    marginTop: 2,
  },
  matchBtn: {
    backgroundColor: ACCENT,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    alignSelf: 'center',
  },
  matchBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontFamily: typography.bold,
  },
  nearSection: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  nearHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 8,
  },
  nearHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    flex: 1,
  },
  accentBar: {
    width: 4,
    height: 36,
    borderRadius: 2,
    backgroundColor: MINT,
    marginTop: 2,
  },
  nearTitle: {
    fontSize: 18,
    fontFamily: typography.bold,
    color: PRIMARY,
  },
  nearSubtitle: {
    fontSize: 12,
    fontFamily: typography.sans,
    color: '#6B7280',
    marginTop: 2,
  },
  distanceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
  distanceText: {
    fontSize: 12,
    fontFamily: typography.semibold,
    color: PRIMARY,
  },
  nearList: {
    gap: 14,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  cardImageWrap: {
    width: '100%',
    height: 200,
    backgroundColor: '#E5E7EB',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  imageFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  favBtn: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardBody: {
    padding: 14,
  },
  titlePriceRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  cardTitle: {
    flex: 1,
    fontSize: 16,
    fontFamily: typography.bold,
    color: '#111827',
  },
  priceCol: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 20,
    fontFamily: typography.bold,
    color: PRIMARY,
  },
  priceType: {
    fontSize: 12,
    fontFamily: typography.sans,
    color: '#6B7280',
    marginTop: 1,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 6,
  },
  locationText: {
    fontSize: 13,
    fontFamily: typography.sans,
    color: '#6B7280',
  },
  specPill: {
    marginTop: 10,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: '#F3F4F6',
  },
  specPillText: {
    fontSize: 12,
    fontFamily: typography.medium,
    color: '#6B7280',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginTop: 12,
  },
  cardFooter: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  viewBtn: {
    backgroundColor: PRIMARY,
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 10,
  },
  viewBtnText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontFamily: typography.bold,
  },
  emptyCard: {
    padding: 24,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    gap: 8,
  },
  emptyTitle: {
    fontSize: 13,
    fontFamily: typography.semibold,
    color: '#111827',
  },
  emptyDesc: {
    fontSize: 12,
    fontFamily: typography.sans,
    color: '#6B7280',
    textAlign: 'center',
  },
});
