// Test script for E-Zone delivery distance measurement and slab charges
const assert = require('assert');

const SHOP_COORDINATES = {
    lat: 22.95540,
    lon: 88.43440,
    name: "E-ZONE Electric, Kataganj Bedibhawan, Kalyani, Nadia, PIN 741250"
};

function calculateHaversineDistanceKm(lat1, lon1, lat2, lon2) {
    if (lat1 == null || lon1 == null || lat2 == null || lon2 == null) return null;
    const nLat1 = Number(lat1), nLon1 = Number(lon1), nLat2 = Number(lat2), nLon2 = Number(lon2);
    if (isNaN(nLat1) || isNaN(nLon1) || isNaN(nLat2) || isNaN(nLon2)) return null;
    const R = 6371; // Earth radius in km
    const dLat = (nLat2 - nLat1) * Math.PI / 180;
    const dLon = (nLon2 - nLon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(nLat1 * Math.PI / 180) * Math.cos(nLat2 * Math.PI / 180) * 
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const dist = R * c;
    return Math.round(dist * 10) / 10;
}

function getDeliverySlab(distKm) {
    if (distKm == null || isNaN(distKm)) {
        return {
            dist: 0,
            fee: 0,
            feeText: 'FREE',
            isAvailable: true,
            tierLabel: 'Within 3 km (Free Delivery)',
            isFree: true,
            alertMessage: null
        };
    }

    const dist = Math.round(distKm * 10) / 10;

    if (dist <= 3) {
        return {
            dist,
            fee: 0,
            feeText: 'FREE',
            isAvailable: true,
            tierLabel: 'Within 3 km (Free)',
            isFree: true,
            alertMessage: null
        };
    }
    if (dist <= 5) {
        return {
            dist,
            fee: 30,
            feeText: '₹30',
            isAvailable: true,
            tierLabel: '3 – 5 km (₹30)',
            isFree: false,
            alertMessage: null
        };
    }
    if (dist <= 10) {
        return {
            dist,
            fee: 60,
            feeText: '₹60',
            isAvailable: true,
            tierLabel: '5 – 10 km (₹60)',
            isFree: false,
            alertMessage: null
        };
    }
    if (dist <= 11) {
        return {
            dist,
            fee: 80,
            feeText: '₹80',
            isAvailable: true,
            tierLabel: '10 – 11 km (₹80)',
            isFree: false,
            alertMessage: null
        };
    }
    if (dist <= 15) {
        return {
            dist,
            fee: 90,
            feeText: '₹90',
            isAvailable: true,
            tierLabel: '11 – 15 km (₹90)',
            isFree: false,
            alertMessage: null
        };
    }
    if (dist <= 20) {
        return {
            dist,
            fee: 120,
            feeText: '₹120',
            isAvailable: true,
            tierLabel: '16 – 20 km (₹120)',
            isFree: false,
            alertMessage: null
        };
    }
    if (dist <= 25) {
        return {
            dist,
            fee: 150,
            feeText: '₹150',
            isAvailable: true,
            tierLabel: '21 – 25 km (₹150)',
            isFree: false,
            alertMessage: null
        };
    }
    if (dist <= 30) {
        return {
            dist,
            fee: 180,
            feeText: '₹180',
            isAvailable: true,
            tierLabel: '26 – 30 km (₹180)',
            isFree: false,
            alertMessage: null
        };
    }
    if (dist <= 35) {
        return {
            dist,
            fee: 210,
            feeText: '₹210',
            isAvailable: true,
            tierLabel: '31 – 35 km (₹210)',
            isFree: false,
            alertMessage: null
        };
    }
    if (dist <= 40) {
        return {
            dist,
            fee: 240,
            feeText: '₹240',
            isAvailable: true,
            tierLabel: '36 – 40 km (₹240)',
            isFree: false,
            alertMessage: null
        };
    }
    if (dist <= 45) {
        return {
            dist,
            fee: 270,
            feeText: '₹270',
            isAvailable: true,
            tierLabel: '41 – 45 km (₹270)',
            isFree: false,
            alertMessage: null
        };
    }
    if (dist <= 50) {
        return {
            dist,
            fee: 300,
            feeText: '₹300',
            isAvailable: true,
            tierLabel: '46 – 50 km (₹300)',
            isFree: false,
            alertMessage: null
        };
    }

    // If its more than 50 km:
    return {
        dist,
        fee: 0,
        feeText: 'Unavailable',
        isAvailable: false,
        tierLabel: 'Beyond 50 km',
        isFree: false,
        alertMessage: 'Service Not Available In This Area'
    };
}

// 1. Test All Slabs
const tests = [
    { dist: 1.5, expectedFee: 0, expectedAvailable: true },
    { dist: 3.0, expectedFee: 0, expectedAvailable: true },
    { dist: 3.1, expectedFee: 30, expectedAvailable: true },
    { dist: 5.0, expectedFee: 30, expectedAvailable: true },
    { dist: 5.1, expectedFee: 60, expectedAvailable: true },
    { dist: 10.0, expectedFee: 60, expectedAvailable: true },
    { dist: 10.5, expectedFee: 80, expectedAvailable: true },
    { dist: 11.0, expectedFee: 80, expectedAvailable: true },
    { dist: 11.1, expectedFee: 90, expectedAvailable: true },
    { dist: 15.0, expectedFee: 90, expectedAvailable: true },
    { dist: 16.0, expectedFee: 120, expectedAvailable: true },
    { dist: 20.0, expectedFee: 120, expectedAvailable: true },
    { dist: 21.0, expectedFee: 150, expectedAvailable: true },
    { dist: 25.0, expectedFee: 150, expectedAvailable: true },
    { dist: 26.0, expectedFee: 180, expectedAvailable: true },
    { dist: 30.0, expectedFee: 180, expectedAvailable: true },
    { dist: 31.0, expectedFee: 210, expectedAvailable: true },
    { dist: 35.0, expectedFee: 210, expectedAvailable: true },
    { dist: 36.0, expectedFee: 240, expectedAvailable: true },
    { dist: 40.0, expectedFee: 240, expectedAvailable: true },
    { dist: 41.0, expectedFee: 270, expectedAvailable: true },
    { dist: 45.0, expectedFee: 270, expectedAvailable: true },
    { dist: 46.0, expectedFee: 300, expectedAvailable: true },
    { dist: 50.0, expectedFee: 300, expectedAvailable: true },
    // > 50km
    { dist: 50.1, expectedFee: 0, expectedAvailable: false, expectedAlert: 'Service Not Available In This Area' },
    { dist: 65.0, expectedFee: 0, expectedAvailable: false, expectedAlert: 'Service Not Available In This Area' },
    { dist: 120.0, expectedFee: 0, expectedAvailable: false, expectedAlert: 'Service Not Available In This Area' }
];

console.log("=== RUNNING DELIVERY SLAB TESTS ===");
let passed = 0;
tests.forEach(t => {
    const res = getDeliverySlab(t.dist);
    assert.strictEqual(res.fee, t.expectedFee, `Fee failed for dist ${t.dist}: got ${res.fee}, expected ${t.expectedFee}`);
    assert.strictEqual(res.isAvailable, t.expectedAvailable, `Availability failed for dist ${t.dist}`);
    if (!t.expectedAvailable) {
        assert.strictEqual(res.alertMessage, t.expectedAlert, `Alert message failed for dist ${t.dist}`);
    }
    console.log(`✓ Distance: ${t.dist.toFixed(1)} km -> Fee: ${res.feeText}, Available: ${res.isAvailable}${res.alertMessage ? ' [ALERT: ' + res.alertMessage + ']' : ''}`);
    passed++;
});

console.log(`\nAll ${passed} slab test assertions PASSED successfully!`);

// 2. Test Local Distances with Shop Coords
console.log("\n=== TESTING SHOP TO REGIONAL PIN DISTANCES ===");
const regionalPins = [
    { pin: '741250', name: 'Kataganj Shop (Store)', lat: 22.9554, lon: 88.4344 },
    { pin: '741251', name: 'Gayespur', lat: 22.9602, lon: 88.4420 },
    { pin: '741235', name: 'Kalyani', lat: 22.9751, lon: 88.4344 },
    { pin: '741245', name: 'Kanchrapara', lat: 22.9284, lon: 88.4552 },
    { pin: '743145', name: 'Halisahar', lat: 22.9150, lon: 88.4230 },
    { pin: '743166', name: 'Naihati', lat: 22.8680, lon: 88.4210 },
    { pin: '741222', name: 'Chakdaha', lat: 23.0800, lon: 88.5200 },
    { pin: '741248', name: 'Ranaghat', lat: 23.1800, lon: 88.5700 },
    { pin: '741201', name: 'Santipur', lat: 23.2500, lon: 88.4300 },
    { pin: '741101', name: 'Krishnanagar', lat: 23.4000, lon: 88.5000 },
    { pin: '741102', name: 'Krishnanagar City', lat: 23.4150, lon: 88.5120 },
    { pin: '700001', name: 'Kolkata Central', lat: 22.5726, lon: 88.3639 },
    { pin: '713216', name: 'Durgapur', lat: 23.5200, lon: 87.3100 },
    { pin: '110001', name: 'New Delhi', lat: 28.6139, lon: 77.2090 }
];

regionalPins.forEach(p => {
    const d = calculateHaversineDistanceKm(SHOP_COORDINATES.lat, SHOP_COORDINATES.lon, p.lat, p.lon);
    const slab = getDeliverySlab(d);
    console.log(`PIN ${p.pin} (${p.name}): ${d} km -> Fee: ${slab.feeText} (${slab.tierLabel})${!slab.isAvailable ? ' *** RED ALERT: ' + slab.alertMessage + ' ***' : ''}`);
});
