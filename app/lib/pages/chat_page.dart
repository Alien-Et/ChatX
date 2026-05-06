import 'dart:convert';
import 'dart:io';

import 'package:common/model/device.dart';
import 'package:common/model/file_type.dart' as CommonFileType;
import 'package:flutter/material.dart';
import 'package:chatx/model/cross_file.dart';
import 'package:chatx/provider/network/send_provider.dart';
import 'package:chatx/provider/receive_history_provider.dart';
import 'package:chatx/provider/selection/selected_sending_files_provider.dart';
import 'package:chatx/util/native/platform_check.dart';
import 'package:refena_flutter/refena_flutter.dart';
import 'package:file_picker/file_picker.dart';
import 'package:chatx/provider/device_info_provider.dart';
import 'package:path/path.dart' as p;
import 'package:chatx/util/file_type_ext.dart';
import 'package:chatx/util/native/open_file.dart';

extension on String {
  CommonFileType.FileType guessFileType() {
    final ext = p.extension(this).toLowerCase();
    switch (ext) {
      case '.jpg':
      case '.jpeg':
      case '.png':
      case '.gif':
      case '.bmp':
      case '.webp':
        return CommonFileType.FileType.image;
      case '.mp4':
      case '.mov':
      case '.avi':
      case '.mkv':
        return CommonFileType.FileType.video;
      case '.pdf':
        return CommonFileType.FileType.pdf;
      case '.txt':
      case '.md':
      case '.json':
      case '.xml':
      case '.html':
      case '.css':
      case '.js':
      case '.dart':
        return CommonFileType.FileType.text;
      case '.apk':
        return CommonFileType.FileType.apk;
      default:
        return CommonFileType.FileType.other;
    }
  }
}

class ChatPage extends StatefulWidget {
  final Device device;

  const ChatPage({required this.device, super.key});

  @override
  State<ChatPage> createState() => _ChatPageState();
}

class _ChatPageState extends State<ChatPage> with Refena {
  final TextEditingController _messageController = TextEditingController();
  final ScrollController _scrollController = ScrollController();
  String? _selectedMessageId;

  @override
  void dispose() {
    _messageController.dispose();
    _scrollController.dispose();
    super.dispose();
  }

  void _sendMessage() async {
    final text = _messageController.text.trim();
    if (text.isEmpty) {
      return;
    }

    _messageController.clear();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _scrollController.animateTo(
        _scrollController.position.maxScrollExtent,
        duration: const Duration(milliseconds: 300),
        curve: Curves.easeOut,
      );
    });

    final CrossFile messageFile = CrossFile.positional('message.txt');

    await ref.notifier(sendProvider).startSession(
          target: widget.device,
          files: [messageFile],
          background: true,
        );
  }

  void _sendFiles() async {
    final result = await FilePicker.platform.pickFiles(
      allowMultiple: true,
      withReadStream: true,
      withData: !checkPlatform([TargetPlatform.windows, TargetPlatform.linux, TargetPlatform.macOS]),
    );

    if (result != null && result.files.isNotEmpty) {
      final files = result.files.map((f) {
        return CrossFile.positional(f.name);
      }).toList();

      await ref.notifier(sendProvider).startSession(
            target: widget.device,
            files: files,
            background: false,
          );
    }
  }

  IconData _getFileIcon(CommonFileType.FileType fileType) {
    switch (fileType) {
      case CommonFileType.FileType.image:
        return Icons.image;
      case CommonFileType.FileType.video:
        return Icons.videocam;
      case CommonFileType.FileType.pdf:
        return Icons.picture_as_pdf;
      case CommonFileType.FileType.text:
        return Icons.description;
      case CommonFileType.FileType.apk:
        return Icons.android;
      default:
        return Icons.insert_drive_file;
    }
  }

  void _showLongPressMenu(BuildContext context) {
    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.transparent,
      builder: (context) {
        return Container(
          decoration: const BoxDecoration(
            color: Color(0xFF2A2A2A),
            borderRadius: BorderRadius.only(
              topLeft: Radius.circular(16),
              topRight: Radius.circular(16),
            ),
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Padding(
                padding: const EdgeInsets.all(16),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceAround,
                  children: [
                    _buildMenuButton(Icons.copy, '复制', Colors.white),
                    _buildMenuButton(Icons.forward, '转发', Colors.white),
                    _buildMenuButton(Icons.delete, '删除', Colors.red),
                  ],
                ),
              ),
              const Divider(color: Color(0xFF4A4A4A)),
              ListTile(
                leading: const Icon(Icons.check_box, color: Colors.white),
                title: const Text('多选', style: TextStyle(color: Colors.white)),
                onTap: () => Navigator.pop(context),
              ),
              ListTile(
                leading: const Icon(Icons.select_all, color: Colors.white),
                title: const Text('自由复制', style: TextStyle(color: Colors.white)),
                onTap: () => Navigator.pop(context),
              ),
              const SizedBox(height: 16),
            ],
          ),
        );
      },
    );
  }

  Widget _buildMenuButton(IconData icon, String label, Color color) {
    return Column(
      children: [
        Icon(icon, color: color, size: 28),
        const SizedBox(height: 4),
        Text(label, style: TextStyle(color: color, fontSize: 12)),
      ],
    );
  }

  void _showPlusMenu(BuildContext context) {
    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.transparent,
      builder: (context) {
        return Container(
          decoration: const BoxDecoration(
            color: Color(0xFF2A2A2A),
            borderRadius: BorderRadius.only(
              topLeft: Radius.circular(16),
              topRight: Radius.circular(16),
            ),
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              Padding(
                padding: const EdgeInsets.all(16),
                child: Row(
                  mainAxisAlignment: MainAxisAlignment.spaceAround,
                  children: [
                    _buildPlusButton(Icons.text_fields, '文字'),
                    _buildPlusButton(Icons.image, '图片'),
                    _buildPlusButton(Icons.file_copy, '文件'),
                  ],
                ),
              ),
              const SizedBox(height: 16),
            ],
          ),
        );
      },
    );
  }

  Widget _buildPlusButton(IconData icon, String label) {
    return Column(
      children: [
        Container(
          width: 56,
          height: 56,
          decoration: BoxDecoration(
            color: const Color(0xFF3A3A3A),
            borderRadius: BorderRadius.circular(14),
          ),
          child: Icon(icon, color: Colors.white, size: 28),
        ),
        const SizedBox(height: 8),
        Text(label, style: const TextStyle(color: Colors.white, fontSize: 12)),
      ],
    );
  }

  void _showMoreMenu(BuildContext context) {
    showModalBottomSheet(
      context: context,
      backgroundColor: Colors.transparent,
      builder: (context) {
        return Container(
          decoration: const BoxDecoration(
            color: Color(0xFF2A2A2A),
            borderRadius: BorderRadius.only(
              topLeft: Radius.circular(16),
              topRight: Radius.circular(16),
            ),
          ),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              ListTile(
                leading: const Icon(Icons.lock, color: Colors.white),
                title: const Text('加密消息', style: TextStyle(color: Colors.white)),
                onTap: () => Navigator.pop(context),
              ),
              ListTile(
                leading: const Icon(Icons.qr_code, color: Colors.white),
                title: const Text('扫码', style: TextStyle(color: Colors.white)),
                onTap: () => Navigator.pop(context),
              ),
              ListTile(
                leading: const Icon(Icons.settings, color: Colors.white),
                title: const Text('设置', style: TextStyle(color: Colors.white)),
                onTap: () => Navigator.pop(context),
              ),
              const SizedBox(height: 16),
            ],
          ),
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    final history = ref.watch(receiveHistoryProvider);
    final currentDevice = ref.read(deviceFullInfoProvider);

    final relevantHistory = history
        .where((entry) =>
            (entry.senderAlias == widget.device.alias && !entry.isMessage) ||
            (entry.senderAlias == currentDevice.alias && entry.isMessage) ||
            (entry.senderAlias == widget.device.alias && entry.isMessage))
        .toList()
      ..sort((a, b) => a.timestamp.compareTo(b.timestamp));

    return Scaffold(
      backgroundColor: Colors.black,
      appBar: AppBar(
        backgroundColor: Colors.black,
        elevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: Colors.white),
          onPressed: () => Navigator.pop(context),
        ),
        title: Column(
          children: [
            Text(
              widget.device.alias,
              style: const TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.w500),
            ),
            const Text(
              '设备已断开连接',
              style: TextStyle(color: Colors.orange, fontSize: 12),
            ),
          ],
        ),
        centerTitle: true,
        actions: [
          IconButton(
            icon: const Icon(Icons.more_vert, color: Colors.white),
            onPressed: () => _showMoreMenu(context),
          ),
        ],
      ),
      body: Column(
        children: [
          Expanded(
            child: ListView.builder(
              controller: _scrollController,
              itemCount: relevantHistory.isNotEmpty ? relevantHistory.length : 1,
              itemBuilder: (context, index) {
                if (relevantHistory.isEmpty) {
                  return const Center(
                    child: Text(
                      '暂无消息',
                      style: TextStyle(color: Colors.grey),
                    ),
                  );
                }
                final entry = relevantHistory[index];
                final isMe = entry.senderAlias == currentDevice.alias;

                return Align(
                  alignment: isMe ? Alignment.centerRight : Alignment.centerLeft,
                  child: GestureDetector(
                    onLongPress: () => _showLongPressMenu(context),
                    child: Container(
                      margin: const EdgeInsets.symmetric(vertical: 8, horizontal: 12),
                      padding: const EdgeInsets.all(12),
                      decoration: BoxDecoration(
                        color: isMe ? const Color(0xFF2563EB) : const Color(0xFF2A2A2A),
                        borderRadius: isMe
                            ? const BorderRadius.only(
                                topLeft: Radius.circular(12),
                                topRight: Radius.circular(12),
                                bottomLeft: Radius.circular(12),
                              )
                            : const BorderRadius.only(
                                topLeft: Radius.circular(12),
                                topRight: Radius.circular(12),
                                bottomRight: Radius.circular(12),
                              ),
                      ),
                      child: entry.isMessage
                          ? Text(
                              entry.fileName,
                              style: const TextStyle(color: Colors.white),
                            )
                          : Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Icon(_getFileIcon(entry.fileType), color: Colors.white),
                                Text(entry.fileName, style: const TextStyle(color: Colors.white)),
                                if (entry.path != null)
                                  TextButton(
                                    onPressed: () {
                                      openFile(context, entry.fileType, entry.path!);
                                    },
                                    child: const Text('Open File'),
                                  ),
                              ],
                            ),
                    ),
                  ),
                );
              },
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(8.0),
            child: Row(
              children: [
                Container(
                  decoration: BoxDecoration(
                    color: const Color(0xFF2A2A2A),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: Row(
                    children: [
                      IconButton(
                        icon: const Icon(Icons.text_fields, color: Colors.grey),
                        onPressed: () {},
                      ),
                      IconButton(
                        icon: const Icon(Icons.image, color: Colors.grey),
                        onPressed: () {},
                      ),
                      IconButton(
                        icon: const Icon(Icons.file_copy, color: Colors.grey),
                        onPressed: _sendFiles,
                      ),
                    ],
                  ),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: Container(
                    decoration: BoxDecoration(
                      color: const Color(0xFF2A2A2A),
                      borderRadius: BorderRadius.circular(20),
                    ),
                    child: TextField(
                      controller: _messageController,
                      decoration: const InputDecoration(
                        hintText: '输入消息...',
                        hintStyle: TextStyle(color: Colors.grey),
                        border: InputBorder.none,
                        contentPadding: EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                      ),
                      style: const TextStyle(color: Colors.white),
                      onSubmitted: (_) => _sendMessage(),
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                Container(
                  width: 44,
                  height: 44,
                  decoration: BoxDecoration(
                    color: const Color(0xFF2A2A2A),
                    borderRadius: BorderRadius.circular(50),
                  ),
                  child: IconButton(
                    icon: const Icon(Icons.add, color: Colors.white),
                    onPressed: () => _showPlusMenu(context),
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
