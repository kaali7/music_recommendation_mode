import pandas as pd
import numpy as np
from sklearn.metrics.pairwise import euclidean_distances, cosine_similarity
from sklearn.preprocessing import StandardScaler, RobustScaler
from sklearn.decomposition import PCA
from sklearn.pipeline import Pipeline
import json

class MoodEngine:
    def __init__(self):
        # Load datasets
        self.spotify_df = pd.read_csv('data/spotify.csv')
        
        self.mood_df = pd.read_csv('data/mood.csv')
        self.mood_df.set_index('emotional_state', inplace=True)
        
        self.track = pd.read_csv('data/track.csv')
        
        
        # # Initialize recommendation engine
        # self.recommender = self.create_optimized_recommendation_engine(self.spotify_df)

    # 
    def normalize_mood(self, mood):
        all_moods = self.mood_df.index.tolist()
        aliases = {
            'happy': 'Cheerful',
            'excited': 'Energetic',
            'melancholy': 'Sad',
            'peaceful': 'Calm'
        }
        m_lower = str(mood).strip().lower()
        if m_lower in aliases:
            return aliases[m_lower]
        for m in all_moods:
            if m.lower() == m_lower:
                return m
        return mood

    def predict_mood_pathway_advanced(self, start_mood, end_mood, num_steps=6):
        """
        Predict optimal mood transition pathway using audio feature similarity
        """
        start_mood = self.normalize_mood(start_mood)
        end_mood = self.normalize_mood(end_mood)
    
        # Get all emotional states
        all_moods = self.mood_df.index.tolist()
        
        # Validate input moods
        if start_mood not in all_moods:
            raise ValueError(f"Start mood '{start_mood}' not found in available moods")
        if end_mood not in all_moods:
            raise ValueError(f"End mood '{end_mood}' not found in available moods")
        
        # Select audio features for distance calculation
        audio_features = ['valence', 'energy', 'tempo', 'acousticness', 'speechiness', 'loudness', 'liveness', 'danceability', 'instrumentalness']

        # Standardize features for better distance calculation
        scaler = StandardScaler()
        features_scaled = scaler.fit_transform(self.mood_df[audio_features])
    
        # Calculate distance matrix
        distance_matrix = euclidean_distances(features_scaled)
        distance_df = pd.DataFrame(distance_matrix, index=all_moods, columns=all_moods)
    
        # Define mood categories for logical progression
        mood_categories = {
            'negative_high_energy': ['Stressed', 'Anxious', 'Frustrated', 'Irritated', 'Overwhelmed'],
            'negative_low_energy': ['Sad', 'Lonely', 'Bored', 'Tired'],
            'neutral_contemplative': ['Thoughtful', 'Indifferent', 'Calm', 'Relaxed'],
            'positive_focused': ['Focused', 'Confident'],
            'positive_high_energy': ['Motivated', 'Cheerful', 'Energetic']
        }
    
        # Find categories with error handling
        def find_category(mood):
            for cat, moods in mood_categories.items():
                if mood in moods:
                    return cat
            # If mood not found in categories, use distance-based approach
            return None
    
        start_cat = find_category(start_mood)
        end_cat = find_category(end_mood)
    
        # If either mood is not in predefined categories, use direct distance-based pathway
        if start_cat is None or end_cat is None:
            # Simple distance-based pathway
            pathway = [start_mood]
            
            # Find intermediate moods that bridge the gap
            current_mood = start_mood
            while len(pathway) < num_steps - 1:
                # Find mood closest to midpoint between current and end
                available_moods = [m for m in all_moods if m not in pathway and m != end_mood]
                if not available_moods:
                    break
                    
                # Calculate midpoint distances
                distances_to_current = [distance_df.loc[current_mood, m] for m in available_moods]
                distances_to_end = [distance_df.loc[m, end_mood] for m in available_moods]
            
                # Find mood that minimizes the sum of distances
                total_distances = [distances_to_current[i] + distances_to_end[i] for i in range(len(available_moods))]
                best_index = np.argmin(total_distances)
                next_mood = available_moods[best_index]
                
                pathway.append(next_mood)
                current_mood = next_mood
            
            pathway.append(end_mood)
            return pathway[:num_steps]
    
        # Category progression order
        category_order = list(mood_categories.keys())
        start_idx = category_order.index(start_cat)
        end_idx = category_order.index(end_cat)
    
        # Build initial pathway through categories
        pathway = [start_mood]
        
        if start_idx < end_idx:
            # Forward progression
            target_categories = category_order[start_idx:end_idx+1]
        elif start_idx > end_idx:
            # Reverse progression
            target_categories = category_order[end_idx:start_idx+1][::-1]
        else:
            # Same category - use distance-based intermediates
            target_categories = [start_cat]
    
        # Add representative moods from each category
        for cat in target_categories[1:]:  # Skip first category (already added)
            available_moods = [m for m in mood_categories[cat] if m != start_mood and m != end_mood]
            if available_moods:
                # Choose mood closest to previous in pathway
                prev_mood = pathway[-1]
                distances = [distance_df.loc[prev_mood, m] for m in available_moods]
                closest_mood = available_moods[np.argmin(distances)]
                pathway.append(closest_mood)
    
        pathway.append(end_mood)
        
        # Fill to exactly num_steps using distance-based selection
        while len(pathway) < num_steps:
            # Find the largest gap in the pathway
            max_gap = 0
            insert_position = -1
            
            for i in range(len(pathway) - 1):
                gap_size = distance_df.loc[pathway[i], pathway[i+1]]
                if gap_size > max_gap:
                    max_gap = gap_size
                    insert_position = i + 1
            
            # Find best mood to insert in the largest gap
            available_moods = [m for m in all_moods if m not in pathway]
            if available_moods:
                # Calculate total distance if inserted
                best_mood = None
                min_total_increase = float('inf')
                
                for candidate in available_moods:
                    # Calculate distance increase if candidate is inserted
                    dist_before = distance_df.loc[pathway[insert_position-1], pathway[insert_position]]
                    dist_after1 = distance_df.loc[pathway[insert_position-1], candidate]
                    dist_after2 = distance_df.loc[candidate, pathway[insert_position]]
                    total_increase = (dist_after1 + dist_after2) - dist_before
                
                    if total_increase < min_total_increase:
                        min_total_increase = total_increase
                        best_mood = candidate
                
                pathway.insert(insert_position, best_mood)
            else:
                break
        
        return pathway[:num_steps]
    
    #
    def get_pathway_features(self, pathway):
        """
        Get audio features for each step in the pathway
        """
        pathway_features = []
        for mood in pathway:
            features = self.mood_df.loc[mood].to_dict()
            features['emotional_state'] = mood
            pathway_features.append(features)
        
        return pd.DataFrame(pathway_features)
    
    def create_optimized_recommendation_engine(self, df):
        """
        Optimized recommendation engine with proper feature selection
        """
    
        # Selected features (no multicollinearity issues)
        optimal_features = ['valence', 'acousticness', 'speechiness', 'instrumentalness', 'liveness', 'danceability']
        
        # Create preprocessing pipeline
        pipeline = Pipeline([
            ('scaler', RobustScaler()),  # Handles outliers
            ('pca', PCA(n_components=0.95))  # Handles any remaining correlation
        ])
        
        X = df[optimal_features]
        # Fit the pipeline and get feature names for proper transformation
        X_processed = pipeline.fit_transform(X)
        
        # Store feature names for proper input validation
        feature_names = optimal_features
        
        def recommend_optimized(input_features, n=7):
            """
            Input audio features directly as a list or array
            """
            # Convert input to DataFrame with proper feature names
            input_df = pd.DataFrame([input_features], columns=feature_names)
            
            # Scale and transform the input
            song_input = pipeline.transform(input_df)
            
            # Find similar songs
            similarities = cosine_similarity(song_input, X_processed)[0]
            similar_indices = similarities.argsort()[::-1][:n]
            
            return df.iloc[similar_indices].copy()  # Return a copy to avoid warnings
        
        return recommend_optimized
    
    # making palylist for change mood from one to another mood
    def mood_change_playlist(self, start, end):
        """
        Create playlist for mood transition from one mood to another
        """
        # Create steps for mood change
        pathway = self.predict_mood_pathway_advanced(start, end, 6)
        
        # Get features as input 
        pathway_df = self.get_pathway_features(pathway)
        imp_columns_pathway = ['valence', 'acousticness', 'speechiness', 'instrumentalness', 'liveness', 'danceability', 'emotional_state']
        path = pathway_df[imp_columns_pathway].set_index('emotional_state').T
        
        # Create recommendation engine
        recommender = self.create_optimized_recommendation_engine(self.spotify_df)
        
        # Create playlist
        playlist_list = []
        
        for col in path.columns:
            imp_columns_output = ['track_id', 'track_name', 'track_artist', 'playlist_genre', 'playlist_subgenre', 'track_popularity', 'track_href', 'duration_ms']
        
            # Get the feature values for this mood
            mood_features = path[col].tolist()
            
            # Get recommendations
            recommendations = recommender(mood_features)
            
            # Ensure we're working with a copy to avoid SettingWithCopyWarning
            df = recommendations[imp_columns_output].copy()
            df['mood'] = col
            
            playlist_list.append(df)
        
        # Concatenate all DataFrames
        if playlist_list:
            playlist = pd.concat(playlist_list, ignore_index=True)
            # print(playlist)
        else:
            print('no')
            playlist = pd.DataFrame()
        
        playlist_dict = {}
        for idx, row in playlist.iterrows():
            track_id = str(row['track_id'])
            if track_id in playlist_dict:
                track_id = f"{track_id}_{idx}"
            playlist_dict[track_id] = row.to_dict()
                
        return json.dumps(playlist_dict, indent=4)
    
    # search engine
    def search_songs(self, query):
        # Implement search functionality
        results = self.spotify_df[
            self.spotify_df['track_name'].str.contains(query, case=False) |
            self.spotify_df['track_artist'].str.contains(query, case=False)
        ].head(20)

    # top 30 of any genre
    def top_30_genre(self, genre):
        genre_data = self.track[self.track['playlist_genre'].str.lower() == str(genre).lower()]
        if genre_data.empty:
            raise ValueError(f"Genre '{genre}' not found")
            
        top_30 = genre_data.sort_values('track_popularity', ascending=False).head(30)
        
        # Convert to list of tracks instead of dictionary with track_id as keys
        top_playlist = top_30.to_dict('records')
        
        return json.dumps(top_playlist, indent=4)
    
    def get_genre_stats(self, genre):
        genre_data = self.track[self.track['playlist_genre'].str.lower() == str(genre).lower()]
        if genre_data.empty:
            return None
            
        return {
            'count': len(genre_data),
            'avg_popularity': genre_data['track_popularity'].mean(),
            'top_songs': genre_data.nlargest(5, 'track_popularity')[['track_name', 'track_artist', 'track_popularity']].to_dict('records')
        }