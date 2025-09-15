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
        
        # Initialize recommendation engine
        self.recommender = self.create_optimized_recommendation_engine()
        
    def create_optimized_recommendation_engine(self):
        optimal_features = ['valence', 'acousticness', 'speechiness', 
                           'instrumentalness', 'liveness', 'danceability']
        
        pipeline = Pipeline([
            ('scaler', RobustScaler()),
            ('pca', PCA(n_components=0.95))
        ])
        
        X = self.spotify_df[optimal_features]
        X_processed = pipeline.fit_transform(X)
        
        def recommend_optimized(input_features, n=7):
            song_input = pipeline.transform([input_features])
            similarities = cosine_similarity(song_input, X_processed)[0]
            similar_indices = similarities.argsort()[::-1][:n]
            return self.spotify_df.iloc[similar_indices]
        
        return recommend_optimized
    
    def predict_mood_pathway_advanced(self, start_mood, end_mood, num_steps=6):
        # Your existing implementation from the notebook
        # [Include the full implementation here]
        pass
        
    def mood_change_playlist(self, start_mood, end_mood):
        pathway = self.predict_mood_pathway_advanced(start_mood, end_mood, 6)
        pathway_df = self.get_pathway_features(pathway)
        
        imp_columns_pathway = ['valence', 'acousticness', 'speechiness', 
                              'instrumentalness', 'liveness', 'danceability', 'emotional_state']
        path = pathway_df[imp_columns_pathway].set_index('emotional_state').T
        
        playlist = pd.DataFrame()
        imp_columns_output = ['track_id', 'track_name', 'track_artist', 'playlist_genre', 
                             'playlist_subgenre', 'track_popularity', 'track_href', 'duration_ms']
        
        for col in path.columns:
            recommendations = self.recommender(path[col].to_list())
            df = recommendations[imp_columns_output]
            df['mood'] = col
            playlist = pd.concat([playlist, df], ignore_index=True)
        
        return playlist.to_dict('records')
    
    def search_songs(self, query):
        # Implement search functionality
        results = self.spotify_df[
            self.spotify_df['track_name'].str.contains(query, case=False) |
            self.spotify_df['track_artist'].str.contains(query, case=False)
        ].head(20)
        
        return results.to_dict('records')
    
    def get_genres_with_songs(self):
        genres = {}
        for genre in self.spotify_df['playlist_genre'].unique():
            genre_songs = self.spotify_df[self.spotify_df['playlist_genre'] == genre].head(10)
            genres[genre] = genre_songs.to_dict('records')
        return genres
    
    def get_pathway_features(self, pathway):
        pathway_features = []
        for mood in pathway:
            features = self.mood_df.loc[mood].to_dict()
            features['emotional_state'] = mood
            pathway_features.append(features)
        return pd.DataFrame(pathway_features)