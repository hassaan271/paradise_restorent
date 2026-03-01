// Mock for react-leaflet in Jest tests
const React = require('react');
const MapContainer = ({ children }) => React.createElement('div', { 'data-testid': 'map-container' }, children);
const TileLayer = () => null;
const Marker = ({ children }) => React.createElement('div', { 'data-testid': 'map-marker' }, children);
const Popup = ({ children }) => React.createElement('div', { 'data-testid': 'map-popup' }, children);
const useMap = () => ({ flyTo: jest.fn(), setView: jest.fn() });

module.exports = { MapContainer, TileLayer, Marker, Popup, useMap };
