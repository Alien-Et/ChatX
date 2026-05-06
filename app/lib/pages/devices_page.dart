import 'package:flutter/material.dart';
import 'package:common/model/device.dart';
import 'package:chatx/provider/network/nearby_devices_provider.dart';
import 'package:chatx/provider/favorites_provider.dart';
import 'package:refena_flutter/refena_flutter.dart';
import 'package:chatx/pages/chat_page.dart';

class DevicesPage extends StatefulWidget {
  const DevicesPage({super.key});

  @override
  State<DevicesPage> createState() => _DevicesPageState();
}

class _DevicesPageState extends State<DevicesPage> with Refena {
  @override
  Widget build(BuildContext context) {
    final nearbyDevicesState = ref.watch(nearbyDevicesProvider);
    final favoriteDevices = ref.watch(favoritesProvider);

    final allDevices = <String, Device>{};
    for (final device in nearbyDevicesState.devices.values) {
      allDevices[device.fingerprint] = device;
    }
    for (final favDevice in favoriteDevices) {
      if (!allDevices.containsKey(favDevice.fingerprint)) {
        allDevices[favDevice.fingerprint] = Device(
          ip: favDevice.ip,
          version: 'unknown',
          port: favDevice.port,
          https: false,
          fingerprint: favDevice.fingerprint,
          alias: favDevice.alias,
          deviceModel: 'unknown',
          deviceType: DeviceType.desktop,
          download: false,
        );
      }
    }

    final sortedDevices = allDevices.values.toList()
      ..sort((a, b) {
        final aOnline = nearbyDevicesState.devices.containsKey(a.ip);
        final bOnline = nearbyDevicesState.devices.containsKey(b.ip);
        if (aOnline && !bOnline) return -1;
        if (!aOnline && bOnline) return 1;
        return a.alias.compareTo(b.alias);
      });

    return Container(
      color: Colors.black,
      child: ListView.builder(
        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
        itemCount: sortedDevices.length,
        itemBuilder: (context, index) {
          final device = sortedDevices[index];
          final isOnline = nearbyDevicesState.devices.containsKey(device.ip);

          return Padding(
            padding: const EdgeInsets.symmetric(vertical: 8),
            child: Container(
              decoration: BoxDecoration(
                color: const Color(0xFF2A2A2A),
                borderRadius: BorderRadius.circular(16),
              ),
              child: ListTile(
                leading: Container(
                  width: 48,
                  height: 48,
                  decoration: BoxDecoration(
                    color: const Color(0xFF3A3A3A),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: const Icon(
                    Icons.smartphone,
                    color: Colors.white,
                    size: 24,
                  ),
                ),
                title: Text(
                  device.alias,
                  style: const TextStyle(
                    color: Colors.white,
                    fontSize: 16,
                    fontWeight: FontWeight.w500,
                  ),
                ),
                subtitle: Text(
                  device.ip.length > 30 ? '${device.ip.substring(0, 30)}...' : device.ip,
                  style: const TextStyle(
                    color: Colors.grey,
                    fontSize: 12,
                  ),
                ),
                trailing: const Icon(
                  Icons.chevron_right,
                  color: Colors.grey,
                ),
                onTap: () {
                  Navigator.of(context).push(
                    MaterialPageRoute(
                      builder: (_) => ChatPage(device: device),
                    ),
                  );
                },
              ),
            ),
          );
        },
      ),
    );
  }
}
